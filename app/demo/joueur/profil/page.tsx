"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Chip, Eyebrow, Card, Progress, Avatar, Pill } from "@/components/demo/ui";
import { player as demoPlayer } from "@/lib/demo/data";
import {
  getSessionUser,
  loadPlayerProfile,
  loadIdentity,
  savePlayerProfile,
  computeCompletion,
} from "@/lib/playerProfile";

const POSITIONS = ["GB", "ARG", "ARD", "DC", "ALG", "AID", "PIV"];
const FEET = [
  { v: "droitier", l: "Droitier" },
  { v: "gaucher", l: "Gaucher" },
];
const STATUTS = [
  { v: "ouvert", l: "Ouvert aux opportunités" },
  { v: "en_observation", l: "En observation" },
  { v: "sous_contrat", l: "Sous contrat" },
  { v: "fin_de_contrat", l: "Fin de contrat" },
];
const DAYS = [
  { v: "lundi", l: "Lun" },
  { v: "mardi", l: "Mar" },
  { v: "mercredi", l: "Mer" },
  { v: "jeudi", l: "Jeu" },
  { v: "vendredi", l: "Ven" },
];
const LEVELS = ["Starligue", "Proligue", "N1", "N2", "N3", "Pré-Nationale", "Régional", "D1F", "D2F"];

const HOUSING_TYPES = [
  { v: "studio", l: "Studio" },
  { v: "t2", l: "T2" },
  { v: "familial", l: "Familial" },
];
const SALARIES = [
  { v: "<1500", l: "< 1 500 €" },
  { v: "1500-2500", l: "1 500 – 2 500 €" },
  { v: "2500-4000", l: "2 500 – 4 000 €" },
  { v: ">4000", l: "> 4 000 €" },
];
const JOB_TYPES = [
  { v: "logistique", l: "Logistique" },
  { v: "animation", l: "Animation / BPJEPS" },
  { v: "restauration", l: "Restauration" },
  { v: "commerce", l: "Commerce" },
  { v: "teletravail", l: "Télétravail" },
  { v: "autre", l: "Autre" },
];
const WORK_STATUSES = [
  { v: "francais_ue", l: "Français / UE", note: "aucune démarche" },
  { v: "titre_sejour", l: "Titre de séjour valide", note: "papiers à jour" },
  { v: "visa_requis", l: "Visa à prévoir", note: "démarches nécessaires" },
];

type ProfileForm = {
  position: string;
  foot: string;
  height_cm: string | number;
  status: string;
  strengths: string[];
  improvements: string[];
  evenings: string[];
  weekend_ok: boolean;
  video_url: string;
  needs_housing: boolean;
  housing_type: string;
  salary_expectation: string;
  needs_job: boolean;
  job_type: string;
  job_compatible_training: boolean;
  work_status: string;
};

type CareerEntry = {
  club_name: string;
  level: string;
  period_start: number | string;
  period_end: number | string;
  matches: number | string;
  goals: number | string;
  highlight: string;
};

const emptyForm: ProfileForm = {
  position: "",
  foot: "",
  height_cm: "",
  status: "ouvert",
  strengths: [],
  improvements: [],
  evenings: [],
  weekend_ok: false,
  video_url: "",
  needs_housing: false,
  housing_type: "",
  salary_expectation: "",
  needs_job: false,
  job_type: "",
  job_compatible_training: true,
  work_status: "",
};

const emptyCareerForm: CareerEntry = {
  club_name: "",
  level: "",
  period_start: "",
  period_end: "",
  matches: "",
  goals: "",
  highlight: "",
};

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function ProfilJoueurPage() {
  const [mode, setMode] = useState("loading"); // loading | demo | real
  const [user, setUser] = useState<any>(null);
  const [identity, setIdentity] = useState<any>(null);
  const [form, setForm] = useState<ProfileForm>(emptyForm);
  const [career, setCareer] = useState<CareerEntry[]>([]);
  const [newStrength, setNewStrength] = useState("");
  const [newImprovement, setNewImprovement] = useState("");
  const [careerForm, setCareerForm] = useState<CareerEntry>(emptyCareerForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const u = await getSessionUser();
      if (!u) {
        setMode("demo");
        return;
      }
      setUser(u);
      try {
        const [id, { profile, career }] = await Promise.all([
          loadIdentity(u.id),
          loadPlayerProfile(u.id),
        ]);
        setIdentity(id);
        if (profile) {
          setForm({
            position: profile.position || "",
            foot: profile.foot || "",
            height_cm: profile.height_cm || "",
            status: profile.status || "ouvert",
            strengths: profile.strengths || [],
            improvements: profile.improvements || [],
            evenings: profile.evenings || [],
            weekend_ok: !!profile.weekend_ok,
            video_url: profile.video_url || "",
            needs_housing: !!profile.needs_housing,
            housing_type: profile.housing_type || "",
            salary_expectation: profile.salary_expectation || "",
            needs_job: !!profile.needs_job,
            job_type: profile.job_type || "",
            job_compatible_training: profile.job_compatible_training !== false,
            work_status: profile.work_status || "",
          });
        }
        setCareer(
          (career || []).map((c) => ({
            club_name: c.club_name,
            level: c.level || "",
            period_start: c.period_start || "",
            period_end: c.period_end || "",
            matches: c.matches || 0,
            goals: c.goals || 0,
            highlight: c.highlight || "",
          }))
        );
      } catch (e) {
        console.error(e);
        setToast("❌ Erreur de chargement du profil");
      }
      setMode("real");
    })();
  }, []);

  const completion = useMemo(() => computeCompletion(form, career), [form, career]);

  const set = <K extends keyof ProfileForm>(k: K, v: ProfileForm[K]) =>
    setForm((p) => ({ ...p, [k]: v }));
  const toggleEvening = (d: string) =>
    set(
      "evenings",
      form.evenings.includes(d)
        ? form.evenings.filter((x) => x !== d)
        : [...form.evenings, d]
    );

  const addChip = (
    field: "strengths" | "improvements",
    value: string,
    clear: (v: string) => void
  ) => {
    const v = value.trim();
    if (!v) return;
    if (!form[field].includes(v)) set(field, [...form[field], v]);
    clear("");
  };

  const addCareerEntry = () => {
    if (!careerForm.club_name.trim()) return;
    setCareer((p) => [...p, { ...careerForm, club_name: careerForm.club_name.trim() }]);
    setCareerForm(emptyCareerForm);
  };

  const save = async () => {
    setSaving(true);
    setToast(null);
    try {
      const careerRows = career.map((c) => ({
        ...c,
        period_start: parseInt(String(c.period_start)) || null,
        period_end: parseInt(String(c.period_end)) || null,
        matches: parseInt(String(c.matches)) || 0,
        goals: parseInt(String(c.goals)) || 0,
      }));
      await savePlayerProfile(user.id, {
        ...form,
        height_cm: parseInt(String(form.height_cm)) || null,
      }, careerRows);
      setToast("✓ Profil enregistré");
    } catch (e) {
      console.error(e);
      setToast("❌ Erreur lors de l'enregistrement");
    }
    setSaving(false);
    setTimeout(() => setToast(null), 3000);
  };

  if (mode === "loading") {
    return (
      <main className="pt-6">
        <p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p>
      </main>
    );
  }

  if (mode === "demo") {
    return <DemoProfil />;
  }

  const initials =
    ((identity?.first_name?.[0] || "") + (identity?.last_name?.[0] || "")).toUpperCase() ||
    user.email[0].toUpperCase();
  const displayName =
    [identity?.first_name, identity?.last_name].filter(Boolean).join(" ") || user.email;

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Mon profil</h1>
        <Chip tone="cyan">{completion} % complété</Chip>
      </div>

      {/* Identité */}
      <Card className="flex items-center gap-3.5">
        <Avatar initials={initials} tone="cyan" size={52} radius={16} fontSize={16} />
        <div className="min-w-0 flex-1">
          <b className="text-[15px]">{displayName}</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">
            {form.position || "Poste à définir"}
            {form.height_cm ? ` · ${form.height_cm} cm` : ""}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Progress value={completion} className="h-1.5 flex-1" />
            <span className="font-display text-[15px] text-v2-cyan">{completion}%</span>
          </div>
        </div>
      </Card>

      {/* Caractéristiques */}
      <Card>
        <Eyebrow>Mes caractéristiques</Eyebrow>
        <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Poste
        </p>
        <div className="flex flex-wrap gap-1.5">
          {POSITIONS.map((p) => (
            <span key={p} onClick={() => set("position", p)} className="cursor-pointer">
              <Pill on={form.position === p} className="px-3 py-1.5 text-[11.5px]">
                {p}
              </Pill>
            </span>
          ))}
        </div>
        <p className="mt-4 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Pied fort
        </p>
        <div className="flex flex-wrap gap-1.5">
          {FEET.map((f) => (
            <span key={f.v} onClick={() => set("foot", f.v)} className="cursor-pointer">
              <Pill on={form.foot === f.v} className="px-3 py-1.5 text-[11.5px]">
                {f.l}
              </Pill>
            </span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
              Taille (cm)
            </p>
            <input
              type="number"
              min="140"
              max="230"
              value={form.height_cm}
              onChange={(e) => set("height_cm", e.target.value)}
              placeholder="190"
              className={inputCls}
            />
          </div>
        </div>
        <p className="mt-4 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Statut
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STATUTS.map((s) => (
            <span key={s.v} onClick={() => set("status", s.v)} className="cursor-pointer">
              <Pill on={form.status === s.v} className="px-3 py-1.5 text-[11.5px]">
                {s.l}
              </Pill>
            </span>
          ))}
        </div>
      </Card>

      {/* Points forts */}
      <ChipEditor
        title="Mes points forts"
        tone="cyan"
        items={form.strengths}
        placeholder="Ex : Tir à 9 mètres"
        value={newStrength}
        onChange={setNewStrength}
        onAdd={() => addChip("strengths", newStrength, setNewStrength)}
        onRemove={(item) => set("strengths", form.strengths.filter((x) => x !== item))}
      />

      {/* Axes de progression */}
      <ChipEditor
        title="Mes axes de progression"
        tone="orange"
        items={form.improvements}
        placeholder="Ex : Main gauche"
        value={newImprovement}
        onChange={setNewImprovement}
        onAdd={() => addChip("improvements", newImprovement, setNewImprovement)}
        onRemove={(item) => set("improvements", form.improvements.filter((x) => x !== item))}
        note="Visibles uniquement par les clubs avec qui tu matches — jamais public."
      />

      {/* Exigences */}
      <Card>
        <Eyebrow>Mes exigences</Eyebrow>
        <p className="mt-2 text-[11.5px] text-v2-muted">
          Visibles par les clubs — ils te proposent des offres qui matchent vraiment.
        </p>

        {/* Logement */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[12.5px] font-semibold">Logement fourni par le club</p>
          <span onClick={() => set("needs_housing", !form.needs_housing)} className="cursor-pointer">
            <Pill on={form.needs_housing} className="px-3 py-1.5 text-[11.5px]">
              {form.needs_housing ? "Oui" : "Non"}
            </Pill>
          </span>
        </div>
        {form.needs_housing && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {HOUSING_TYPES.map((h) => (
              <span key={h.v} onClick={() => set("housing_type", h.v)} className="cursor-pointer">
                <Pill on={form.housing_type === h.v} className="px-3 py-1.5 text-[11.5px]">
                  {h.l}
                </Pill>
              </span>
            ))}
          </div>
        )}

        {/* Salaire */}
        <p className="mt-4 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Prétention salariale (mensuelle)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SALARIES.map((s) => (
            <span
              key={s.v}
              onClick={() => set("salary_expectation", form.salary_expectation === s.v ? "" : s.v)}
              className="cursor-pointer"
            >
              <Pill on={form.salary_expectation === s.v} className="px-3 py-1.5 text-[11.5px]">
                {s.l}
              </Pill>
            </span>
          ))}
        </div>

        {/* Emploi */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[12.5px] font-semibold">Emploi à côté du handball</p>
          <span onClick={() => set("needs_job", !form.needs_job)} className="cursor-pointer">
            <Pill on={form.needs_job} className="px-3 py-1.5 text-[11.5px]">
              {form.needs_job ? "Je cherche" : "Non"}
            </Pill>
          </span>
        </div>
        {form.needs_job && (
          <>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {JOB_TYPES.map((j) => (
                <span key={j.v} onClick={() => set("job_type", j.v)} className="cursor-pointer">
                  <Pill on={form.job_type === j.v} className="px-3 py-1.5 text-[11.5px]">
                    {j.l}
                  </Pill>
                </span>
              ))}
            </div>
            <div className="mt-2">
              <span
                onClick={() => set("job_compatible_training", !form.job_compatible_training)}
                className="cursor-pointer"
              >
                <Pill on={form.job_compatible_training} className="px-3 py-1.5 text-[11.5px]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Compatible avec les entraînements
                </Pill>
              </span>
            </div>
          </>
        )}
      </Card>

      {/* Statut administratif */}
      <Card>
        <Eyebrow>Statut administratif</Eyebrow>
        <p className="mt-2 text-[11.5px] text-v2-muted">
          Les clubs amateurs privilégient les joueurs en règle en France — c&apos;est
          affiché sur ta carte et tes annonces d&apos;arrivée.
        </p>
        <div className="mt-3 flex flex-col gap-1.5">
          {WORK_STATUSES.map((s) => (
            <span key={s.v} onClick={() => set("work_status", s.v)} className="cursor-pointer">
              <div
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-colors ${
                  form.work_status === s.v
                    ? "border-v2-cyan bg-v2-cyan/[0.08]"
                    : "border-v2-line bg-v2-field"
                }`}
              >
                <span className="text-[12.5px] font-semibold">{s.l}</span>
                <span className={`text-[11px] font-semibold ${s.v === "visa_requis" ? "text-v2-orange" : "text-v2-green"}`}>
                  {s.note}
                </span>
              </div>
            </span>
          ))}
        </div>
      </Card>

      {/* Carrière */}
      <Card>
        <Eyebrow>Ma carrière</Eyebrow>
        <div className="mt-3 flex flex-col gap-2">
          {career.length === 0 && (
            <p className="text-[12px] text-v2-muted-2">
              Aucune saison renseignée — ajoute ton premier club ci-dessous.
            </p>
          )}
          {career.map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 rounded-xl border border-v2-line bg-v2-field px-3 py-2.5"
            >
              <span
                className={`mt-1 h-2.5 w-2.5 flex-none rounded-full ${i === career.length - 1 ? "bg-v2-cyan" : "bg-v2-muted-2"}`}
              />
              <div className="min-w-0 flex-1">
                <b className="text-[13px]">{c.club_name}</b>
                {c.level && (
                  <Chip tone="cyan" className="ml-1.5 text-[10px]">
                    {c.level}
                  </Chip>
                )}
                <p className="mt-0.5 text-[11.5px] text-v2-muted">
                  {c.period_start || "…"} → {c.period_end || "en cours"}
                  {c.matches ? ` · ${c.matches} matchs, ${c.goals} buts` : ""}
                  {c.highlight ? ` · ${c.highlight}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCareer(career.filter((_, j) => j !== i))}
                className="text-v2-muted-2 transition-colors hover:text-v2-orange"
                aria-label="Supprimer"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Ajout d'une saison */}
        <div className="mt-3 rounded-xl border border-dashed border-v2-muted-2/30 p-3">
          <div className="grid grid-cols-2 gap-2">
            <input
              value={careerForm.club_name}
              onChange={(e) => setCareerForm((p) => ({ ...p, club_name: e.target.value }))}
              placeholder="Club *"
              className={`${inputCls} col-span-2`}
            />
            <select
              value={careerForm.level}
              onChange={(e) => setCareerForm((p) => ({ ...p, level: e.target.value }))}
              className={`${inputCls} cursor-pointer`}
            >
              <option value="">Niveau —</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                value={careerForm.period_start}
                onChange={(e) => setCareerForm((p) => ({ ...p, period_start: e.target.value }))}
                placeholder="2021"
                className={inputCls}
              />
              <input
                type="number"
                value={careerForm.period_end}
                onChange={(e) => setCareerForm((p) => ({ ...p, period_end: e.target.value }))}
                placeholder="en cours"
                className={inputCls}
              />
            </div>
            <input
              type="number"
              value={careerForm.matches}
              onChange={(e) => setCareerForm((p) => ({ ...p, matches: e.target.value }))}
              placeholder="Matchs"
              className={inputCls}
            />
            <input
              type="number"
              value={careerForm.goals}
              onChange={(e) => setCareerForm((p) => ({ ...p, goals: e.target.value }))}
              placeholder="Buts"
              className={inputCls}
            />
            <input
              value={careerForm.highlight}
              onChange={(e) => setCareerForm((p) => ({ ...p, highlight: e.target.value }))}
              placeholder="Fait marquant (optionnel)"
              className={`${inputCls} col-span-2`}
            />
          </div>
          <button
            type="button"
            onClick={addCareerEntry}
            disabled={!careerForm.club_name.trim()}
            className="mt-2.5 w-full rounded-[12px] border border-v2-line bg-v2-field py-2.5 text-[12.5px] font-bold text-v2-text transition-colors enabled:hover:border-v2-cyan/40 disabled:opacity-40"
          >
            + Ajouter cette saison
          </button>
        </div>
      </Card>

      {/* Disponibilités */}
      <Card>
        <Eyebrow>Mes disponibilités</Eyebrow>
        <p className="mt-2 text-[12px] text-v2-muted">
          Soirs d&apos;entraînement possibles — utilisés par le filtre « compatible entraînement ».
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {DAYS.map((d) => (
            <span key={d.v} onClick={() => toggleEvening(d.v)} className="cursor-pointer">
              <Pill on={form.evenings.includes(d.v)} className="px-3 py-1.5 text-[11.5px]">
                {d.l}
              </Pill>
            </span>
          ))}
        </div>
        <div className="mt-2">
          <span onClick={() => set("weekend_ok", !form.weekend_ok)} className="cursor-pointer">
            <Pill on={form.weekend_ok}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              Week-ends matchs OK
            </Pill>
          </span>
        </div>
      </Card>

      {/* Vidéo */}
      <Card>
        <Eyebrow>Vidéo de jeu</Eyebrow>
        <p className="mt-2 text-[12px] text-v2-muted">
          Lien YouTube / Vimeo de tes highlights — affiché sur ta carte (Pass Pro).
        </p>
        <input
          value={form.video_url}
          onChange={(e) => set("video_url", e.target.value)}
          placeholder="https://youtube.com/watch?v=…"
          className={`${inputCls} mt-2.5`}
        />
      </Card>

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-cyan),#18A8C8)",
          boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
        }}
      >
        {saving ? "Enregistrement…" : "Enregistrer mon profil"}
      </button>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-5 py-3 text-[13px] font-semibold"
          style={{
            background: "#101E38",
            borderColor: toast.startsWith("✓") ? "rgba(52,211,153,.4)" : "rgba(239,68,68,.4)",
            color: toast.startsWith("✓") ? "#34D399" : "#F87171",
            boxShadow: "0 16px 40px rgba(0,0,0,.5)",
          }}
        >
          {toast}
        </div>
      )}
    </main>
  );
}

/* ── Éditeur de chips (points forts / axes) ─────────────── */
function ChipEditor({
  title,
  tone,
  items,
  placeholder,
  value,
  onChange,
  onAdd,
  onRemove,
  note,
}: {
  title: string;
  tone: "cyan" | "orange" | "green" | "gold";
  items: string[];
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onAdd: () => void;
  onRemove: (item: string) => void;
  note?: string;
}) {
  return (
    <Card>
      <Eyebrow>{title}</Eyebrow>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span key={item} className="inline-flex items-center gap-1">
            <Chip tone={tone}>{item}</Chip>
            <button
              type="button"
              onClick={() => onRemove(item)}
              className="-ml-1 text-[11px] text-v2-muted-2 transition-colors hover:text-v2-orange"
              aria-label={`Retirer ${item}`}
            >
              ✕
            </button>
          </span>
        ))}
        {items.length === 0 && (
          <p className="text-[12px] text-v2-muted-2">Rien pour l&apos;instant — ajoute ci-dessous.</p>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), onAdd())}
          placeholder={placeholder}
          className={inputCls}
        />
        <button
          type="button"
          onClick={onAdd}
          disabled={!value.trim()}
          className="flex-none rounded-xl border border-v2-line bg-v2-field px-4 text-[12.5px] font-bold text-v2-text transition-colors enabled:hover:border-v2-cyan/40 disabled:opacity-40"
        >
          + Ajouter
        </button>
      </div>
      {note && <p className="mt-2.5 text-[11.5px] text-v2-muted">{note}</p>}
    </Card>
  );
}

/* ── Version démo (non connecté) ────────────────────────── */
function DemoProfil() {
  const player = demoPlayer;
  return (
    <main className="pt-6">
      <Link
        href="/register?role=joueur"
        className="mb-4 flex items-center gap-3 rounded-2xl border border-v2-cyan/30 px-4 py-3"
        style={{ background: "linear-gradient(120deg,rgba(58,216,240,.12),rgba(58,216,240,.03))" }}
      >
        <span className="text-lg">✨</span>
        <p className="flex-1 text-[12.5px] leading-snug text-v2-muted">
          <b className="text-v2-text">Mode démo.</b> Crée ton compte gratuit pour remplir
          ton vrai profil — il sera visible par les clubs.
        </p>
        <span className="text-[13px] font-bold text-v2-cyan">→</span>
      </Link>

      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Mon profil</h1>
        <Chip tone="cyan">{player.profileCompletion} % complété</Chip>
      </div>

      <Card className="flex items-center gap-3.5">
        <Avatar initials={player.initials} tone="cyan" size={52} radius={16} fontSize={16} />
        <div className="min-w-0 flex-1">
          <b className="text-[15px]">{player.name}</b>
          <p className="mt-0.5 text-[12px] text-v2-muted">
            {player.position} · {player.club}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Progress value={player.profileCompletion} className="h-1.5 flex-1" />
            <span className="font-display text-[15px] text-v2-cyan">{player.profileCompletion}%</span>
          </div>
        </div>
      </Card>

      <Card>
        <Eyebrow>Mes caractéristiques</Eyebrow>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { label: "Poste", value: player.position },
            { label: "Pied fort", value: player.foot },
            { label: "Taille", value: player.height },
            { label: "Âge", value: player.age },
            { label: "Niveau", value: player.league },
            { label: "Statut", value: player.status },
          ].map((c) => (
            <div key={c.label} className="rounded-xl border border-v2-line bg-v2-field px-3 py-2.5">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-v2-muted-2">
                {c.label}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold">{c.value}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <Eyebrow>Mes points forts</Eyebrow>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {player.strengths.map((s) => (
            <Chip key={s} tone="cyan">
              {s}
            </Chip>
          ))}
        </div>
      </Card>

      <Card>
        <Eyebrow>Mes axes de progression</Eyebrow>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {player.improvements.map((s) => (
            <Chip key={s} tone="orange">
              {s}
            </Chip>
          ))}
        </div>
        <p className="mt-2.5 text-[11.5px] text-v2-muted">
          Visibles uniquement par les clubs avec qui tu matches — jamais public.
        </p>
      </Card>

      <Card>
        <Eyebrow>Ma carrière</Eyebrow>
        <div className="mt-3.5 flex flex-col">
          {player.career.map((step, i) => (
            <div key={step.club} className="flex gap-3">
              <div className="flex flex-none flex-col items-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${step.current ? "bg-v2-cyan" : "bg-v2-muted-2"}`}
                  style={step.current ? { boxShadow: "0 0 12px rgba(58,216,240,.8)" } : undefined}
                />
                {i < player.career.length - 1 && <span className="w-0.5 flex-1 bg-v2-line" />}
              </div>
              <div className={i < player.career.length - 1 ? "pb-4" : ""}>
                <b className="text-[13.5px]">{step.club}</b>
                {step.current && (
                  <Chip tone="cyan" className="ml-1.5 text-[10px]">
                    actuel
                  </Chip>
                )}
                <p className="mt-0.5 text-[12px] text-v2-muted">
                  {step.period} · {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
