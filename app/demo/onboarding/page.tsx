"use client";

import { useState } from "react";
import Link from "next/link";
import { Chip, Eyebrow, Card, Progress, Pill } from "@/components/demo/ui";
import { onboardingSteps } from "@/lib/demo/data";

const POSITIONS = ["GB", "ARG", "ARD", "DC", "ALG", "AID", "PIV"];
const FEET = ["Droitier", "Gaucher"];
const LEVELS = ["Starligue", "Proligue", "N1", "N2", "N3", "Pré-Nationale", "Régional", "D1F", "D2F"];
const HOUSING = ["Studio", "T2", "Familial"];
const SALARIES = ["< 1 500 €", "1 500 – 2 500 €", "2 500 – 4 000 €", "> 4 000 €"];
const JOB_TYPES = ["Logistique", "Animation / BPJEPS", "Restauration", "Commerce", "Télétravail", "Autre"];
const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven"];

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  // Réponses (démo — seront branchées sur Supabase en Phase B)
  const [position, setPosition] = useState("");
  const [foot, setFoot] = useState("");
  const [height, setHeight] = useState("");
  const [level, setLevel] = useState("");
  const [club, setClub] = useState("");
  const [needsHousing, setNeedsHousing] = useState(false);
  const [housing, setHousing] = useState("");
  const [salary, setSalary] = useState("");
  const [needsJob, setNeedsJob] = useState(false);
  const [jobType, setJobType] = useState("");
  const [evenings, setEvenings] = useState<string[]>([]);
  const [weekend, setWeekend] = useState(false);
  const [video, setVideo] = useState("");

  const total = onboardingSteps.length;
  const current = onboardingSteps[step];
  const totalXp = onboardingSteps.reduce((n, s) => n + s.xp, 0);

  const canContinue =
    step === 0 ? position !== "" :
    step === 1 ? height !== "" :
    step === 2 ? club.trim() !== "" :
    true;

  const next = () => {
    setEarnedXp((x) => x + current.xp);
    if (step === total - 1) setDone(true);
    else setStep((s) => s + 1);
  };

  const toggleEvening = (d: string) =>
    setEvenings((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]));

  /* ── Écran final ─────────────────────────────────────── */
  if (done) {
    return (
      <main className="flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center pt-6 text-center">
        <span className="text-5xl">🎉</span>
        <h1 className="mt-4 font-display text-[44px] leading-[0.95]">
          Ta carte est prête.
        </h1>
        <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-v2-muted">
          Profil complété à <b className="text-v2-cyan">100%</b> — tu es maintenant
          visible par les clubs qui recrutent à ton poste.
        </p>
        <div className="mt-5 flex items-center gap-2">
          <Chip tone="gold">+{earnedXp} XP gagnés</Chip>
          <Chip tone="green">Badge « Profil complet »</Chip>
        </div>
        <div
          className="mt-8 w-full max-w-[320px] rounded-3xl border p-5"
          style={{
            borderColor: "rgba(184,137,43,.45)",
            background: "linear-gradient(155deg,#FFFFFF 0%,#EDF1F7 80%)",
            boxShadow: "0 24px 60px -30px rgba(13,30,58,.25)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[40px] leading-none text-v2-gold">78</span>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-v2-muted">
              {position || "ARD"} · {level || "Proligue"}
            </span>
          </div>
          <p className="mt-2 text-left font-display text-[22px] tracking-[0.02em]">
            TA CARTE VIVANTE
          </p>
          <p className="text-left text-[11.5px] text-v2-muted">
            Mise à jour après chaque match · visible par les clubs
          </p>
        </div>
        <Link
          href="/demo/joueur/carte"
          className="mt-6 w-full max-w-[320px] rounded-[14px] py-3.5 text-[14px] font-extrabold text-[#04222B]"
          style={{
            background: "linear-gradient(135deg,#3AD8F0,#18A8C8)",
            boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
          }}
        >
          Voir ma carte →
        </Link>
        <Link href="/demo/joueur" className="mt-3 text-[12.5px] font-semibold text-v2-muted">
          Aller à mon accueil
        </Link>
      </main>
    );
  }

  /* ── Parcours ────────────────────────────────────────── */
  return (
    <main className="pt-6">
      {/* Progression */}
      <div className="flex items-center justify-between px-1">
        <Link href="/demo/joueur" className="text-[12px] font-semibold text-v2-muted">
          ← Plus tard
        </Link>
        <Chip tone="cyan">
          Étape {step + 1}/{total} · +{current.xp} XP
        </Chip>
      </div>
      <div className="mt-3 flex gap-1">
        {onboardingSteps.map((s, i) => (
          <span
            key={s.id}
            className="h-1.5 flex-1 rounded-full"
            style={{
              background:
                i < step
                  ? "var(--color-v2-green)"
                  : i === step
                    ? "linear-gradient(90deg,var(--color-v2-blue),var(--color-v2-cyan))"
                    : "var(--color-v2-field)",
            }}
          />
        ))}
      </div>

      <h1 className="mt-5 text-[24px] font-extrabold tracking-tight">{current.title}</h1>
      <p className="mt-1 text-[12.5px] text-v2-muted">
        {step === 0 && "Ton poste principal sur le terrain."}
        {step === 1 && "Les bases de ta carte joueur."}
        {step === 2 && "Ton club actuel — tu ajouteras ton historique ensuite."}
        {step === 3 && "Ce que tu attends d'un club — ça rend le matching précis."}
        {step === 4 && "Quand peux-tu t'entraîner et jouer ?"}
        {step === 5 && "Le lien vers tes highlights — l'argument n°1 pour les clubs."}
      </p>

      {/* Étape 1 : poste */}
      {step === 0 && (
        <Card>
          <Eyebrow>Poste principal</Eyebrow>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {POSITIONS.map((p) => (
              <span key={p} onClick={() => setPosition(p)} className="cursor-pointer">
                <Pill on={position === p} className="px-3.5 py-2 text-[12px]">{p}</Pill>
              </span>
            ))}
          </div>
          <Eyebrow className="mt-5">Pied fort</Eyebrow>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {FEET.map((f) => (
              <span key={f} onClick={() => setFoot(f)} className="cursor-pointer">
                <Pill on={foot === f} className="px-3.5 py-2 text-[12px]">{f}</Pill>
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Étape 2 : caractéristiques */}
      {step === 1 && (
        <Card>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <Eyebrow>Taille (cm)</Eyebrow>
              <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="190" className={`${inputCls} mt-2`} />
            </div>
            <div>
              <Eyebrow>Niveau actuel</Eyebrow>
              <select value={level} onChange={(e) => setLevel(e.target.value)} className={`${inputCls} mt-2 cursor-pointer`}>
                <option value="">—</option>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>
      )}

      {/* Étape 3 : carrière */}
      {step === 2 && (
        <Card>
          <Eyebrow>Club actuel</Eyebrow>
          <input value={club} onChange={(e) => setClub(e.target.value)} placeholder="Ex : Saran HB" className={`${inputCls} mt-2`} />
          <p className="mt-2.5 text-[11.5px] text-v2-muted">
            Tu complèteras ton parcours complet (saisons, stats) depuis ton profil.
          </p>
        </Card>
      )}

      {/* Étape 4 : exigences */}
      {step === 3 && (
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Logement fourni</p>
            <span onClick={() => setNeedsHousing(!needsHousing)} className="cursor-pointer">
              <Pill on={needsHousing} className="px-3 py-1.5 text-[11.5px]">{needsHousing ? "Oui" : "Non"}</Pill>
            </span>
          </div>
          {needsHousing && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {HOUSING.map((h) => (
                <span key={h} onClick={() => setHousing(h)} className="cursor-pointer">
                  <Pill on={housing === h} className="px-3 py-1.5 text-[11.5px]">{h}</Pill>
                </span>
              ))}
            </div>
          )}
          <Eyebrow className="mt-4">Prétention salariale</Eyebrow>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SALARIES.map((s) => (
              <span key={s} onClick={() => setSalary(salary === s ? "" : s)} className="cursor-pointer">
                <Pill on={salary === s} className="px-3 py-1.5 text-[11.5px]">{s}</Pill>
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-[12.5px] font-semibold">Emploi à côté</p>
            <span onClick={() => setNeedsJob(!needsJob)} className="cursor-pointer">
              <Pill on={needsJob} className="px-3 py-1.5 text-[11.5px]">{needsJob ? "Je cherche" : "Non"}</Pill>
            </span>
          </div>
          {needsJob && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {JOB_TYPES.map((j) => (
                <span key={j} onClick={() => setJobType(j)} className="cursor-pointer">
                  <Pill on={jobType === j} className="px-3 py-1.5 text-[11.5px]">{j}</Pill>
                </span>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Étape 5 : dispos */}
      {step === 4 && (
        <Card>
          <Eyebrow>Soirs d&apos;entraînement</Eyebrow>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {DAYS.map((d) => (
              <span key={d} onClick={() => toggleEvening(d)} className="cursor-pointer">
                <Pill on={evenings.includes(d)} className="px-3.5 py-2 text-[12px]">{d}</Pill>
              </span>
            ))}
          </div>
          <div className="mt-3">
            <span onClick={() => setWeekend(!weekend)} className="cursor-pointer">
              <Pill on={weekend}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Week-ends matchs OK
              </Pill>
            </span>
          </div>
        </Card>
      )}

      {/* Étape 6 : vidéo */}
      {step === 5 && (
        <Card>
          <Eyebrow>Lien vidéo (YouTube / Vimeo)</Eyebrow>
          <input value={video} onChange={(e) => setVideo(e.target.value)} placeholder="https://youtube.com/watch?v=…" className={`${inputCls} mt-2`} />
          <p className="mt-2.5 text-[11.5px] text-v2-muted">
            2-3 minutes de highlights suffisent. Tu pourras l&apos;ajouter plus tard si tu préfères.
          </p>
        </Card>
      )}

      {/* Bouton continuer */}
      <button
        type="button"
        onClick={next}
        disabled={!canContinue}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#04222B] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
        style={{
          background: "linear-gradient(135deg,#3AD8F0,#18A8C8)",
          boxShadow: "0 8px 24px -8px rgba(58,216,240,.5)",
        }}
      >
        {step === total - 1 ? `Terminer · +${earnedXp + current.xp} XP` : `Continuer · +${current.xp} XP`}
      </button>
      {step === total - 1 && (
        <p className="mt-2 text-center text-[11px] text-v2-muted-2">
          Total possible : +{totalXp} XP
        </p>
      )}
    </main>
  );
}
