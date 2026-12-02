"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eyebrow, Card, Pill, Chip } from "@/components/demo/ui";

const LEVELS = ["Starligue", "Proligue", "N1", "N2", "N3", "Pré-Nationale", "Régional", "D1F", "D2F"];
const FORMATS = ["Poules", "Poules + finale", "Championnat"];
const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function OrganiserPage() {
  const router = useRouter();
  const [type, setType] = useState<"tournoi" | "amical">("tournoi");
  const [form, setForm] = useState({
    name: "",
    date: "",
    city: "",
    venue: "",
    level: "",
    maxTeams: "8",
    entryFee: "",
    refereeFee: "",
    format: "Poules",
    notes: "",
    busShare: false,
    busSeats: "",
    busCost: "",
  });

  const set = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));
  const canSubmit = form.name.trim() !== "" && form.date !== "" && form.city.trim() !== "";

  const submit = () => {
    // Démo : la publication réelle arrive avec la Phase B (migration 0016)
    router.push("/demo/club/matchs");
  };

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Organiser</h1>
        <Link href="/demo/club/matchs" className="text-[12px] font-semibold text-v2-muted">
          Annuler
        </Link>
      </div>

      {/* Type */}
      <div className="mt-4 flex gap-1 rounded-xl border border-v2-line bg-v2-field p-1">
        {(["tournoi", "amical"] as const).map((t) => (
          <span
            key={t}
            onClick={() => setType(t)}
            className={`flex-1 cursor-pointer rounded-[9px] py-2 text-center text-[12.5px] transition-colors ${
              type === t ? "border border-v2-line bg-v2-panel-2 font-extrabold" : "font-semibold text-v2-muted"
            }`}
          >
            {t === "tournoi" ? "🏆 Tournoi" : "🤝 Match amical"}
          </span>
        ))}
      </div>

      {/* Infos */}
      <Card>
        <Eyebrow>{type === "tournoi" ? "Le tournoi" : "Le match"}</Eyebrow>
        <input
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder={type === "tournoi" ? "Ex : Tournoi de préparation de Saran" : "Ex : Match amical de reprise"}
          className={`${inputCls} mt-2.5`}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Date *</p>
            <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className={inputCls} />
          </div>
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Ville *</p>
            <input value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Saran" className={inputCls} />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Gymnase</p>
            <input value={form.venue} onChange={(e) => set("venue", e.target.value)} placeholder="Palais des sports" className={inputCls} />
          </div>
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Niveau</p>
            <select value={form.level} onChange={(e) => set("level", e.target.value)} className={`${inputCls} cursor-pointer`}>
              <option value="">—</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Modalités tournoi */}
      {type === "tournoi" && (
        <Card>
          <Eyebrow>Modalités</Eyebrow>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Équipes</p>
              <input type="number" value={form.maxTeams} onChange={(e) => set("maxTeams", e.target.value)} className={inputCls} />
            </div>
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Inscription €</p>
              <input type="number" value={form.entryFee} onChange={(e) => set("entryFee", e.target.value)} placeholder="80" className={inputCls} />
            </div>
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Arbitre €/match</p>
              <input type="number" value={form.refereeFee} onChange={(e) => set("refereeFee", e.target.value)} placeholder="50" className={inputCls} />
            </div>
          </div>
          <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Format</p>
          <div className="flex flex-wrap gap-1.5">
            {FORMATS.map((f) => (
              <span key={f} onClick={() => set("format", f)} className="cursor-pointer">
                <Pill on={form.format === f} className="px-3 py-1.5 text-[11.5px]">{f}</Pill>
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Transport partagé */}
      <Card
        style={
          form.busShare
            ? { borderColor: "rgba(5,150,105,.35)", background: "linear-gradient(120deg,rgba(5,150,105,.08),rgba(5,150,105,.02))" }
            : undefined
        }
      >
        <div className="flex items-center justify-between">
          <Eyebrow>🚌 Transport partagé</Eyebrow>
          <span onClick={() => set("busShare", !form.busShare)} className="cursor-pointer">
            <Pill on={form.busShare} className="px-3 py-1.5 text-[11.5px]">
              {form.busShare ? "Proposé" : "Non"}
            </Pill>
          </span>
        </div>
        <p className="mt-1.5 text-[11.5px] text-v2-muted">
          Mutualise un bus avec les clubs participants — la quote-part se calcule toute seule.
        </p>
        {form.busShare && (
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Places du bus</p>
              <input type="number" value={form.busSeats} onChange={(e) => set("busSeats", e.target.value)} placeholder="50" className={inputCls} />
            </div>
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Coût estimé €</p>
              <input type="number" value={form.busCost} onChange={(e) => set("busCost", e.target.value)} placeholder="660" className={inputCls} />
            </div>
          </div>
        )}
      </Card>

      <textarea
        value={form.notes}
        onChange={(e) => set("notes", e.target.value)}
        placeholder="Infos pratiques : horaires, restauration, vestiaires…"
        rows={3}
        className={`${inputCls} mt-3.5 resize-none`}
      />

      <button
        type="button"
        onClick={submit}
        disabled={!canSubmit}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-white transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)",
          boxShadow: "0 8px 24px -8px rgba(14,116,144,.5)",
        }}
      >
        {type === "tournoi" ? "Publier le tournoi" : "Publier le match"}
      </button>
      <p className="mt-2 text-center text-[11px] text-v2-muted-2">
        Visible par les clubs de la région et les arbitres inscrits.
      </p>
    </main>
  );
}
