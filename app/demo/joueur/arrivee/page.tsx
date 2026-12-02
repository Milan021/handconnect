"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Chip, Eyebrow, Card, Avatar, WorkStatusBadge } from "@/components/demo/ui";
import { getSessionUser, loadPlayerProfile } from "@/lib/playerProfile";
import { publishArrival, loadMyArrival, closeMyArrival } from "@/lib/arrivals";

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";

export default function ArriveePage() {
  const [mode, setMode] = useState("loading"); // loading | demo | real
  const [user, setUser] = useState<any>(null);
  const [sportProfile, setSportProfile] = useState<any>(null);
  const [active, setActive] = useState<any>(null);
  const [form, setForm] = useState({ city: "", dept: "", arrivalDate: "", flexible: false, message: "" });
  const [publishing, setPublishing] = useState(false);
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
        const [{ profile }, my] = await Promise.all([
          loadPlayerProfile(u.id),
          loadMyArrival(u.id),
        ]);
        setSportProfile(profile);
        setActive(my);
      } catch (e) {
        console.error(e);
      }
      setMode("real");
    })();
  }, []);

  const set = (k: string, v: unknown) => setForm((p) => ({ ...p, [k]: v }));
  const canPublish = form.city.trim() !== "";

  const publish = async () => {
    if (!canPublish || publishing) return;
    setPublishing(true);
    try {
      const a = await publishArrival(user.id, {
        city: form.city.trim(),
        dept: form.dept.trim() || null,
        arrivalDate: form.flexible ? null : form.arrivalDate || null,
        message: form.message.trim() || null,
      });
      setActive(a);
      setToast("✓ Annonce publiée — les clubs de la région sont notifiés");
    } catch (e: any) {
      setToast("❌ " + (e?.message || "Erreur"));
    }
    setPublishing(false);
    setTimeout(() => setToast(null), 3500);
  };

  const close = async () => {
    await closeMyArrival(user.id);
    setActive(null);
  };

  if (mode === "loading") {
    return (
      <main className="pt-6">
        <p className="pt-20 text-center text-[13px] text-v2-muted">Chargement…</p>
      </main>
    );
  }

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Je débarque</h1>
        <Chip tone="cyan">Nouveau</Chip>
      </div>
      <p className="mt-1 px-1 text-[12.5px] text-v2-muted">
        Annonce ton arrivée dans une région — les clubs de la zone sont notifiés et
        peuvent te proposer club, emploi et logement.
      </p>

      {mode === "demo" && (
        <Link
          href="/register?role=joueur"
          className="mt-4 flex items-center gap-3 rounded-2xl border border-v2-cyan/30 px-4 py-3"
          style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))" }}
        >
          <span className="text-lg">📣</span>
          <p className="flex-1 text-[12.5px] leading-snug text-v2-muted">
            <b className="text-v2-text">Mode démo.</b> Crée ton compte pour annoncer
            ton arrivée aux clubs.
          </p>
          <span className="text-[13px] font-bold text-v2-cyan">→</span>
        </Link>
      )}

      {/* Annonce active */}
      {active && (
        <Card
          style={{
            background: "linear-gradient(120deg,rgba(5,150,105,.10),rgba(5,150,105,.03))",
            borderColor: "rgba(5,150,105,.35)",
          }}
        >
          <div className="flex items-center justify-between">
            <Eyebrow style={{ color: "var(--color-v2-green)" }}>Annonce active</Eyebrow>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-v2-green">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-v2-green" /> En ligne
            </span>
          </div>
          <p className="mt-2 text-[14px] font-bold">
            📍 {active.city}{active.dept ? ` (${active.dept})` : ""} —{" "}
            {active.arrival_date
              ? `arrivée le ${new Date(active.arrival_date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}`
              : "date flexible"}
          </p>
          {active.message && <p className="mt-1 text-[12.5px] text-v2-muted">« {active.message} »</p>}
          <p className="mt-2.5 text-[11.5px] text-v2-muted">
            Visible par les clubs de la région · tes exigences (emploi, logement) et ton
            statut sont joints automatiquement.
          </p>
          <button
            type="button"
            onClick={close}
            className="mt-3 text-[12px] font-semibold text-v2-muted underline-offset-2 hover:underline"
          >
            Clôturer l&apos;annonce
          </button>
        </Card>
      )}

      {/* Formulaire */}
      {!active && (
        <>
          <Card>
            <Eyebrow>Ton arrivée</Eyebrow>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="col-span-2">
                <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
                  Ville d&apos;arrivée *
                </p>
                <input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="Ex : Nîmes"
                  className={inputCls}
                />
              </div>
              <div>
                <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
                  Département
                </p>
                <input
                  value={form.dept}
                  onChange={(e) => set("dept", e.target.value)}
                  placeholder="30"
                  className={inputCls}
                />
              </div>
              <div>
                <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted">
                  Date d&apos;arrivée
                </p>
                <input
                  type="date"
                  value={form.arrivalDate}
                  onChange={(e) => set("arrivalDate", e.target.value)}
                  disabled={form.flexible}
                  className={`${inputCls} disabled:opacity-40`}
                />
              </div>
            </div>
            <div className="mt-2.5">
              <span onClick={() => set("flexible", !form.flexible)} className="cursor-pointer">
                <Chip tone={form.flexible ? "cyan" : "cyan"} className={form.flexible ? "" : "opacity-50"}>
                  {form.flexible ? "✓ Date flexible" : "Date flexible ?"}
                </Chip>
              </span>
            </div>
            <textarea
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Un mot pour les clubs : pourquoi tu débarques, ce que tu cherches…"
              rows={3}
              className={`${inputCls} mt-3 resize-none`}
            />
          </Card>

          {/* Ce que les clubs verront */}
          {sportProfile && (
            <Card>
              <Eyebrow>Ce que les clubs verront</Eyebrow>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {sportProfile.position && <Chip tone="cyan">{sportProfile.position}</Chip>}
                <WorkStatusBadge status={sportProfile.work_status} />
                {sportProfile.needs_job && <Chip tone="green">Cherche un emploi</Chip>}
                {sportProfile.needs_housing && <Chip tone="green">Cherche un logement</Chip>}
              </div>
              <p className="mt-2.5 text-[11px] text-v2-muted-2">
                Complète ton profil pour afficher plus d&apos;infos aux clubs.
              </p>
            </Card>
          )}

          <button
            type="button"
            onClick={publish}
            disabled={!canPublish || publishing}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] border-none py-3.5 text-[14px] font-extrabold text-white transition-all enabled:hover:-translate-y-0.5 disabled:opacity-40"
            style={{
              background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)",
              boxShadow: "0 8px 24px -8px rgba(14,116,144,.5)",
            }}
          >
            {publishing ? "Publication…" : "📣 Annoncer mon arrivée aux clubs"}
          </button>
          <p className="mt-2 text-center text-[11px] text-v2-muted-2">
            Les clubs de la région reçoivent une notification en temps réel.
          </p>
        </>
      )}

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
