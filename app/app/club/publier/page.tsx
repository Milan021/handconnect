"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Chip, Eyebrow, Card, Pill } from "@/components/demo/ui";
import { getSessionUser } from "@/lib/playerProfile";
import { publishAnnonce } from "@/lib/matching";

const POSITIONS = ["GB", "ARG", "ARD", "DC", "ALG", "AID", "PIV"];
const LEVELS = ["Starligue", "Proligue", "N1", "N2", "N3", "Pré-Nationale", "Régional", "D1F", "D2F"];
const HOUSING_TYPES = [
  { v: "studio", l: "Studio" },
  { v: "t2", l: "T2" },
  { v: "familial", l: "Familial" },
];
const JOB_TYPES = [
  { v: "logistique", l: "Logistique" },
  { v: "animation", l: "Animation / BPJEPS" },
  { v: "restauration", l: "Restauration" },
  { v: "commerce", l: "Commerce" },
  { v: "teletravail", l: "Télétravail" },
  { v: "autre", l: "Autre" },
];
const DAYS = [
  { v: "lundi", l: "Lun" },
  { v: "mardi", l: "Mar" },
  { v: "mercredi", l: "Mer" },
  { v: "jeudi", l: "Jeu" },
  { v: "vendredi", l: "Ven" },
];

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function PublierAnnoncePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [checking, setChecking] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    position: "",
    level: "",
    city: "",
    dept: "",
    description: "",
    offers_housing: false,
    housing_type: "",
    salary_min: "",
    salary_max: "",
    offers_job: false,
    job_type: "",
    training_evenings: [] as string[],
    weekend_ok: false,
    is_pro: false,
  });

  useEffect(() => {
    (async () => {
      setUser(await getSessionUser());
      setChecking(false);
    })();
  }, []);

  const set = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));
  const toggleEvening = (d: string) =>
    set(
      "training_evenings",
      form.training_evenings.includes(d)
        ? form.training_evenings.filter((x) => x !== d)
        : [...form.training_evenings, d]
    );

  const canPublish = form.title.trim() !== "" && form.position !== "";

  const submit = async () => {
    if (!canPublish || publishing) return;
    setPublishing(true);
    setError(null);
    try {
      await publishAnnonce(user.id, form);
      router.push("/app/club/annonces");
    } catch (e: any) {
      setError(e?.message || "Erreur lors de la publication");
      setPublishing(false);
    }
  };

  if (checking) {
    return (
      <main className="pt-6">
        <p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="pt-6">
        <Card className="py-8 text-center">
          <p className="text-[14px] font-semibold">Publier une recherche</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-v2-muted">
            Connecte-toi avec ton compte club pour publier tes recherches de joueurs.
          </p>
          <Link
            href="/register?role=club"
            className="mt-4 inline-block rounded-[12px] px-5 py-2.5 text-[12.5px] font-extrabold text-white"
            style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)" }}
          >
            Créer un compte club
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Publier une recherche</h1>
        <Link href="/app/club/pipeline" className="text-[12px] font-semibold text-v2-muted">
          Annuler
        </Link>
      </div>

      {/* Le poste */}
      <Card>
        <Eyebrow>Le poste recherché</Eyebrow>
        <input
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="Ex : Arrière droit — Équipe pro"
          className={`${inputCls} mt-2.5`}
        />
        <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Poste *
        </p>
        <div className="flex flex-wrap gap-1.5">
          {POSITIONS.map((p) => (
            <span key={p} onClick={() => set("position", p)} className="cursor-pointer">
              <Pill on={form.position === p} className="px-3 py-1.5 text-[11.5px]">{p}</Pill>
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Niveau</p>
            <select value={form.level} onChange={(e) => set("level", e.target.value)} className={`${inputCls} cursor-pointer`}>
              <option value="">—</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Ville</p>
            <input value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Saran" className={inputCls} />
          </div>
        </div>
        <textarea
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Décris le poste, le projet sportif, l'ambiance…"
          rows={3}
          className={`${inputCls} mt-3 resize-none`}
        />
      </Card>

      {/* Avantages */}
      <Card>
        <Eyebrow>Les avantages affichés</Eyebrow>
        <p className="mt-1.5 text-[11.5px] text-v2-muted">
          Ce sont eux qui attirent les joueurs — et qui font monter ton score de matching.
        </p>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">Logement fourni</p>
          <span onClick={() => set("offers_housing", !form.offers_housing)} className="cursor-pointer">
            <Pill on={form.offers_housing} className="px-3 py-1.5 text-[11.5px]">
              {form.offers_housing ? "Oui" : "Non"}
            </Pill>
          </span>
        </div>
        {form.offers_housing && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {HOUSING_TYPES.map((h) => (
              <span key={h.v} onClick={() => set("housing_type", h.v)} className="cursor-pointer">
                <Pill on={form.housing_type === h.v} className="px-3 py-1.5 text-[11.5px]">{h.l}</Pill>
              </span>
            ))}
          </div>
        )}

        <p className="mt-4 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Salaire mensuel (€)
        </p>
        <div className="flex gap-2">
          <input type="number" value={form.salary_min} onChange={(e) => set("salary_min", e.target.value)} placeholder="Min" className={inputCls} />
          <input type="number" value={form.salary_max} onChange={(e) => set("salary_max", e.target.value)} placeholder="Max" className={inputCls} />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold">Emploi possible à côté</p>
          <span onClick={() => set("offers_job", !form.offers_job)} className="cursor-pointer">
            <Pill on={form.offers_job} className="px-3 py-1.5 text-[11.5px]">
              {form.offers_job ? "Oui" : "Non"}
            </Pill>
          </span>
        </div>
        {form.offers_job && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {JOB_TYPES.map((j) => (
              <span key={j.v} onClick={() => set("job_type", j.v)} className="cursor-pointer">
                <Pill on={form.job_type === j.v} className="px-3 py-1.5 text-[11.5px]">{j.l}</Pill>
              </span>
            ))}
          </div>
        )}
      </Card>

      {/* Entraînements */}
      <Card>
        <Eyebrow>Entraînements</Eyebrow>
        <p className="mt-1.5 mb-2 text-[11.5px] text-v2-muted">
          Les soirs d'entraînement — pour le filtre « compatible entraînement ».
        </p>
        <div className="flex flex-wrap gap-1.5">
          {DAYS.map((d) => (
            <span key={d.v} onClick={() => toggleEvening(d.v)} className="cursor-pointer">
              <Pill on={form.training_evenings.includes(d.v)} className="px-3 py-1.5 text-[11.5px]">{d.l}</Pill>
            </span>
          ))}
        </div>
        <div className="mt-2">
          <span onClick={() => set("weekend_ok", !form.weekend_ok)} className="cursor-pointer">
            <Pill on={form.weekend_ok} className="px-3 py-1.5 text-[11.5px]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Matchs le week-end
            </Pill>
          </span>
        </div>
      </Card>

      {/* Annonce Pro */}
      <Card style={{ borderColor: form.is_pro ? "rgba(184,137,43,.4)" : undefined }}>
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow>Annonce Pro</Eyebrow>
            <p className="mt-1.5 text-[11.5px] leading-snug text-v2-muted">
              Identité du club masquée pour les joueurs — ils débloquent l'annonce pour 1 €
              (offerte une fois par mois, ou incluse dans le Pass Mercato à 9,99 €). À réserver
              aux recrutements confidentiels.
            </p>
          </div>
          <span onClick={() => set("is_pro", !form.is_pro)} className="cursor-pointer">
            <Pill on={form.is_pro} className="px-3 py-1.5 text-[11.5px]">
              {form.is_pro ? "Oui" : "Non"}
            </Pill>
          </span>
        </div>
      </Card>

      {error && (
        <div className="mt-3 rounded-[10px] border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-[12.5px] font-medium text-red-500">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={submit}
        disabled={!canPublish || publishing}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#2B1004] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)",
          boxShadow: "0 8px 24px -8px rgba(234,88,12,.5)",
        }}
      >
        {publishing ? "Publication…" : "Publier la recherche"}
      </button>
      <p className="mt-2 text-center text-[11px] text-v2-muted-2">
        Visible immédiatement par les joueurs matchés à ce poste.
      </p>
    </main>
  );
}
