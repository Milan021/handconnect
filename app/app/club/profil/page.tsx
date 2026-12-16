"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Eyebrow, Card } from "@/components/demo/ui";
import { LogoutButton } from "@/components/LogoutButton";
import { getSessionUser } from "@/lib/playerProfile";
import {
  loadClubByOwner,
  ensureClub,
  saveClub,
  submitVerificationDoc,
} from "@/lib/clubs";

const DIVISIONS = ["N1", "N2", "N3", "Pré-Nationale", "Régional", "Départemental", "D1F", "D2F"];

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function ProfilClub() {
  const [user, setUser] = useState<any>(null);
  const [mode, setMode] = useState("loading"); // loading | noclub | real
  const [club, setClub] = useState<any>(null);
  const [form, setForm] = useState({ name: "", city: "", division: "", motivation: "" });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    (async () => {
      const u = await getSessionUser();
      if (!u) {
        setMode("noclub");
        return;
      }
      setUser(u);
      try {
        const c = await loadClubByOwner(u.id);
        if (c) {
          setClub(c);
          setForm({
            name: c.name || "",
            city: c.city || "",
            division: c.division || "",
            motivation: c.motivation || "",
          });
          setMode("real");
        } else {
          setMode("noclub");
        }
      } catch (e) {
        console.error(e);
        setMode("noclub");
      }
    })();
  }, []);

  const createClub = async () => {
    if (!user || !form.name.trim()) {
      showToast("❌ Renseigne au moins le nom du club");
      return;
    }
    try {
      const c = await ensureClub(user.id, {
        name: form.name.trim(),
        city: form.city.trim(),
        division: form.division,
      });
      setClub(c);
      setMode("real");
      showToast("✓ Fiche club créée");
    } catch (e: any) {
      console.error(e);
      showToast(`❌ ${e?.message || "Erreur lors de la création"}`);
    }
  };

  const save = async () => {
    if (!club || saving) return;
    setSaving(true);
    try {
      await saveClub(club.id, { ...form, name: form.name.trim() });
      setClub((c: any) => ({ ...c, ...form }));
      showToast("✓ Profil club enregistré");
    } catch (e: any) {
      console.error(e);
      showToast(`❌ ${e?.message || "Erreur lors de l'enregistrement"}`);
    }
    setSaving(false);
  };

  const uploadDoc = async (file: File) => {
    if (!club || uploading) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast("❌ Fichier trop lourd (5 Mo maximum)");
      return;
    }
    setUploading(true);
    try {
      await submitVerificationDoc(club.id, file);
      setClub((c: any) => ({ ...c, verification_status: "pending", verification_doc_path: "déposé" }));
      showToast("✓ Justificatif déposé — vérification en cours (< 24 h)");
    } catch (e: any) {
      console.error(e);
      showToast(`❌ ${e?.message || "Erreur lors du dépôt"}`);
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  if (mode === "loading") {
    return (
      <main className="pt-6">
        <p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p>
      </main>
    );
  }

  if (mode === "noclub" || !user) {
    return (
      <main className="pt-6">
        <div className="flex items-center justify-between px-1">
          <h1 className="text-[22px] font-extrabold tracking-tight">Profil club</h1>
        </div>
        <Card>
          <Eyebrow>Créer la fiche du club</Eyebrow>
          <p className="mt-1.5 text-[11.5px] leading-snug text-v2-muted">
            Quelques informations pour commencer — tu pourras publier tes besoins une fois le
            club vérifié.
          </p>
          <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
            Nom du club *
          </p>
          <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="USM Saran" className={inputCls} />
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Ville</p>
              <input value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} placeholder="Saran" className={inputCls} />
            </div>
            <div>
              <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Niveau principal</p>
              <select value={form.division} onChange={(e) => setForm((p) => ({ ...p, division: e.target.value }))} className={`${inputCls} cursor-pointer`}>
                <option value="">—</option>
                {DIVISIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={createClub}
            className="mt-4 flex w-full items-center justify-center rounded-[14px] border-none py-3 text-[13px] font-extrabold text-[#2B1004]"
            style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)", boxShadow: "0 8px 24px -8px rgba(234,88,12,.4)" }}
          >
            Créer la fiche club
          </button>
        </Card>
        {user && <LogoutButton />}
      </main>
    );
  }

  const status = club.verification_status || "none";

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Profil club</h1>
        {status === "verified" && (
          <Chip tone="gold">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Club vérifié
          </Chip>
        )}
      </div>

      {/* Vérification */}
      {status === "verified" ? (
        <Card style={{ borderColor: "rgba(26,158,96,.35)", background: "linear-gradient(120deg,rgba(26,158,96,.08),rgba(26,158,96,.02))" }}>
          <div className="flex items-center gap-2.5">
            <span className="text-lg">✅</span>
            <p className="text-[12.5px] leading-snug text-v2-green">
              <b>Club vérifié.</b> Badge visible par tous les joueurs — tu peux publier tes besoins.
            </p>
          </div>
        </Card>
      ) : status === "pending" ? (
        <Card style={{ borderColor: "rgba(242,193,78,.4)" }}>
          <div className="flex items-center gap-2.5">
            <span className="text-lg">⏳</span>
            <p className="text-[12.5px] leading-snug text-v2-muted">
              <b className="text-v2-text">En vérification.</b> Un administrateur contrôle ton
              justificatif — délai habituel <b>&lt; 24 h ouvrées</b>.
            </p>
          </div>
        </Card>
      ) : status === "rejected" ? (
        <Card style={{ borderColor: "rgba(239,68,68,.35)" }}>
          <div className="flex items-start gap-2.5">
            <span className="text-lg">⚠️</span>
            <div className="flex-1">
              <p className="text-[12.5px] leading-snug text-v2-muted">
                <b className="text-v2-text">Justificatif refusé.</b>
                {club.verification_note ? ` Motif : ${club.verification_note}.` : ""} Dépose un
                document conforme (extrait FFHB, courrier en-tête club, page officielle du club).
              </p>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && uploadDoc(e.target.files[0])}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="mt-3 rounded-xl border border-v2-line bg-v2-field px-4 py-2.5 text-[12px] font-bold text-v2-text transition-colors hover:border-v2-cyan/40 disabled:opacity-50"
              >
                {uploading ? "Envoi…" : "↻ Déposer un nouveau justificatif"}
              </button>
            </div>
          </div>
        </Card>
      ) : (
        <Card style={{ borderColor: "rgba(14,116,144,.3)" }}>
          <Eyebrow>Vérification du club</Eyebrow>
          <p className="mt-1.5 text-[11.5px] leading-snug text-v2-muted">
            Pour publier tes besoins, dépose un justificatif : <b>extrait FFHB</b>,{" "}
            <b>courrier en-tête du club</b> ou <b>page officielle</b> (PDF, JPG, PNG — 5 Mo max).
            Vérification manuelle sous 24 h ouvrées.
          </p>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && uploadDoc(e.target.files[0])}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="mt-3 w-full rounded-xl border border-v2-line bg-v2-field py-3 text-[12.5px] font-bold text-v2-text transition-colors hover:border-v2-cyan/40 disabled:opacity-50"
          >
            {uploading ? "Envoi du justificatif…" : "📎 Déposer le justificatif"}
          </button>
        </Card>
      )}

      {/* Infos */}
      <Card>
        <Eyebrow>Informations</Eyebrow>
        <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Nom du club
        </p>
        <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className={inputCls} />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Ville</p>
            <input value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className={inputCls} />
          </div>
          <div>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">Niveau principal</p>
            <select value={form.division} onChange={(e) => setForm((p) => ({ ...p, division: e.target.value }))} className={`${inputCls} cursor-pointer`}>
              <option value="">—</option>
              {DIVISIONS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
          Présentation
        </p>
        <textarea
          value={form.motivation}
          onChange={(e) => setForm((p) => ({ ...p, motivation: e.target.value }))}
          placeholder="Projet sportif, ambiance, structure…"
          rows={3}
          className={`${inputCls} resize-none`}
        />
      </Card>

      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-[#2B1004] transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
        style={{
          background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)",
          boxShadow: "0 8px 24px -8px rgba(234,88,12,.5)",
        }}
      >
        {saving ? "Enregistrement…" : "Enregistrer"}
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

      <LogoutButton />
    </main>
  );
}
