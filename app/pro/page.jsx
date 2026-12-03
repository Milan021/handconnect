"use client";
import { useState, useEffect, useMemo } from "react";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { getSectorById, getSectorLabel, getSectorColor, SECTORS } from "../../lib/sectors";
import { ATHLETE_SKILLS, getSkillLabel } from "../../lib/skills";
import ChatWidget from "../../components/ChatWidget";
import NotificationBell from "../../components/NotificationBell";
import { Card, Chip, Eyebrow, Avatar } from "../../components/demo/ui";

const CONTRACT_COLORS = { cdi: "#059669", cdd: "#2E6BF0", alternance: "#7C3AED", stage: "#D97706", interim: "#DC2626" };
const LEVELS = ["lnh", "starligue", "proligue", "n1", "n2", "n3", "d1f", "d2f"];

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60";
const labelCls = "mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted";

function Badge({ children, tone = "cyan" }) {
  return <Chip tone={tone} className="text-[10px]">{children}</Chip>;
}

export default function ProDashboard() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("offers");
  const [toast, setToast] = useState("");
  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [myApplications, setMyApplications] = useState([]);
  const [appLoading, setAppLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user: u } } = await supabase.auth.getUser();
      if (!u) { window.location.href = "/login"; return; }
      setUser(u);
      const { data: p } = await supabase.from("profiles").select("*").eq("id", u.id).single();
      setProfile(p || {});
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setJobsLoading(true);
      const { data } = await supabase
        .from("jobs")
        .select("*, companies(id,name,logo_url)")
        .eq("is_active", true)
        .eq("job_type", "reconversion")
        .order("created_at", { ascending: false });
      setJobs(data || []);
      setJobsLoading(false);
    })();
  }, [user]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setAppLoading(true);
      const { data } = await supabase
        .from("job_applications")
        .select("*, jobs(title,company,city,contract_type,sector)")
        .eq("applicant_id", user.id)
        .order("created_at", { ascending: false });
      setMyApplications(data || []);
      setAppLoading(false);
    })();
  }, [user]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3500); };

  const matchingScore = (job) => {
    let score = 0;
    if (!profile) return score;
    if (profile.desired_sectors && job.sector && profile.desired_sectors.includes(job.sector)) score += 40;
    if (profile.city && job.city && job.city.toLowerCase().includes(profile.city.toLowerCase())) score += 30;
    if (job.handball_compatible) score += 20;
    return score;
  };

  const sortedJobs = useMemo(
    () => [...jobs].sort((a, b) => matchingScore(b) - matchingScore(a)),
    [jobs, profile]
  );

  const handleLogout = async () => { await supabase.auth.signOut(); window.location.href = "/login"; };

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-v2-board text-[13px] text-v2-muted">
        Chargement…
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-v2-board pb-16 text-v2-text">
      {toast && (
        <div className="fixed right-6 top-6 z-[9999] rounded-2xl border px-5 py-3.5 text-[13px] font-semibold backdrop-blur-xl"
          style={{
            background: toast.startsWith("❌") ? "rgba(239,68,68,0.12)" : "rgba(5,150,105,0.12)",
            borderColor: toast.startsWith("❌") ? "rgba(239,68,68,0.3)" : "rgba(5,150,105,0.3)",
            color: toast.startsWith("❌") ? "#DC2626" : "#059669",
          }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-v2-line bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#3AD8F0,#2E6BF0)" }}>🤾</span>
            <div>
              <span className="font-display text-[18px] tracking-[0.03em]">HANDBALLCONNECT</span>
              <span className="ml-2 text-[9px] font-bold uppercase tracking-[0.16em] text-v2-muted-2">Espace Pro</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            {profile?.is_pro && <Chip tone="gold" className="text-[10px]">PRO</Chip>}
            <NotificationBell user={user} />
            <button onClick={handleLogout} className="rounded-lg border border-red-500/25 bg-red-500/[0.06] px-3 py-1.5 text-[11px] font-semibold text-red-500">
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-7">
        {/* Carte de bienvenue */}
        <Card className="!mt-0" style={{ background: "linear-gradient(135deg,rgba(46,107,240,.08),rgba(14,116,144,.03))", borderColor: "rgba(46,107,240,.25)" }}>
          <div className="flex flex-wrap items-center gap-4">
            <span className="grid h-14 w-14 flex-none place-items-center rounded-2xl text-2xl" style={{ background: "rgba(46,107,240,.12)", border: "1px solid rgba(46,107,240,.3)" }}>🎯</span>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-[26px] leading-none tracking-[0.02em]">
                Bienvenue, <span className="text-v2-blue">{profile?.first_name || "Champion"}</span>
              </h1>
              <p className="mt-1 text-[12.5px] text-v2-muted">
                {profile?.current_league ? `${profile.current_league.toUpperCase()} — ` : ""}
                {profile?.contract_end_date
                  ? `Fin de contrat : ${new Date(profile.contract_end_date).toLocaleDateString("fr-FR")}`
                  : "Préparez votre reconversion"}
              </p>
            </div>
            <button onClick={() => setEditingProfile(!editingProfile)} className="rounded-xl border border-v2-blue/30 bg-v2-blue/[0.08] px-4 py-2.5 text-[12px] font-bold text-v2-blue">
              {editingProfile ? "Annuler" : "✏️ Mon profil reconversion"}
            </button>
          </div>
        </Card>

        {editingProfile && (
          <ProProfileEditor
            user={user}
            profile={profile}
            onSave={(p) => { setProfile(p); setEditingProfile(false); showToast("✅ Profil mis à jour"); }}
            onToast={showToast}
          />
        )}

        {/* CTA matching */}
        <Link href="/app/club/matchs" className="mt-5 inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-[14px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-blue),#1D4ED8)", boxShadow: "0 8px 24px -8px rgba(46,107,240,.5)" }}>
          🔍 Rechercher un emploi
        </Link>

        {/* Onglets */}
        <div className="mt-6 flex gap-1 border-b border-v2-line pb-3">
          {[
            { key: "offers", label: "🎯 Offres pour moi", count: jobs.length },
            { key: "applications", label: "📨 Mes candidatures", count: myApplications.length },
            { key: "profile", label: "👤 Mon profil" },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] transition-colors ${activeTab === tab.key ? "bg-v2-cyan/10 font-bold text-v2-cyan" : "font-semibold text-v2-muted"}`}>
              {tab.label}
              {tab.count !== undefined && (
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${activeTab === tab.key ? "bg-v2-cyan/20 text-v2-cyan" : "bg-v2-field text-v2-muted-2"}`}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Onglet Offres */}
        {activeTab === "offers" && (
          <div className="mt-5">
            {jobsLoading ? (
              <p className="py-16 text-center text-[13px] text-v2-muted">Chargement des offres…</p>
            ) : sortedJobs.length === 0 ? (
              <Card className="py-14 text-center">
                <div className="mb-3 text-4xl">📭</div>
                <p className="text-[14px] text-v2-muted">Aucune offre de reconversion disponible pour le moment.</p>
                <p className="mt-2 text-[12px] text-v2-muted-2">Complétez votre profil pour recevoir des suggestions personnalisées.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-3">
                {sortedJobs.map((job) => {
                  const score = matchingScore(job);
                  const ctColor = CONTRACT_COLORS[job.contract_type?.toLowerCase()] || "cyan";
                  return (
                    <button key={job.id} onClick={() => setSelectedJob(job)}
                      className="rounded-2xl border border-v2-line bg-v2-panel p-5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-24px_rgba(11,21,38,.25)]"
                      style={{ borderLeft: `3px solid ${score >= 70 ? "var(--color-v2-green)" : score >= 40 ? "var(--color-v2-blue)" : "var(--color-v2-line)"}` }}>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone="cyan">{job.contract_type}</Badge>
                        {job.sector && <Badge tone="blue">{getSectorLabel(job.sector)}</Badge>}
                        {job.handball_compatible && <Badge tone="green">Compatible handball</Badge>}
                        {job.reconversion_package === "complete" && <Badge tone="gold">⭐ Accompagnement complet</Badge>}
                        {score >= 70 && <Badge tone="green">🔥 Match {score}%</Badge>}
                      </div>
                      <h3 className="mt-2 text-[15px] font-bold">{job.title}</h3>
                      <p className="text-[12.5px] text-v2-muted">
                        {job.companies?.name || job.company} · {job.city}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Onglet Candidatures */}
        {activeTab === "applications" && (
          <div className="mt-5">
            {appLoading ? (
              <p className="py-16 text-center text-[13px] text-v2-muted">Chargement…</p>
            ) : myApplications.length === 0 ? (
              <Card className="py-14 text-center">
                <div className="mb-3 text-4xl">📨</div>
                <p className="text-[14px] text-v2-muted">Vous n'avez pas encore postulé.</p>
                <p className="mt-2 text-[12px] text-v2-muted-2">Parcourez les offres et candidatez en un clic.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-3">
                {myApplications.map((app) => (
                  <Card key={app.id} className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <b className="text-[14px]">{app.jobs?.title}</b>
                      <p className="mt-0.5 text-[12px] text-v2-muted">
                        {app.jobs?.company} · {app.jobs?.city} · {new Date(app.created_at).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                    <Badge tone={app.status === "accepted" ? "green" : app.status === "rejected" ? "orange" : "cyan"}>
                      {app.status === "pending" ? "En attente" : app.status === "seen" ? "Vue" : app.status === "accepted" ? "Acceptée" : "Refusée"}
                    </Badge>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Onglet Profil */}
        {activeTab === "profile" && (
          <Card className="mt-5">
            <Eyebrow>Mon profil reconversion</Eyebrow>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ["Ligue", profile?.current_league?.toUpperCase() || "—"],
                ["Fin de contrat", profile?.contract_end_date ? new Date(profile.contract_end_date).toLocaleDateString("fr-FR") : "—"],
                ["Disponibilité", profile?.availability_date ? new Date(profile.availability_date).toLocaleDateString("fr-FR") : "—"],
                ["Ville", profile?.city || "—"],
              ].map(([l, v]) => (
                <div key={l} className="rounded-xl border border-v2-line bg-v2-field px-3 py-2.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-v2-muted-2">{l}</p>
                  <p className="mt-0.5 text-[13px] font-semibold">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-v2-muted-2">Secteurs visés</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {profile?.desired_sectors?.length
                  ? profile.desired_sectors.map((s) => <Badge key={s} tone="cyan">{getSectorLabel(s)}</Badge>)
                  : <span className="text-[12px] text-v2-muted-2">—</span>}
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-v2-muted-2">Compétences</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {profile?.athlete_skills?.length
                  ? profile.athlete_skills.map((s) => <Badge key={s} tone="green">{getSkillLabel(s)}</Badge>)
                  : <span className="text-[12px] text-v2-muted-2">—</span>}
              </div>
            </div>
            <button onClick={() => setEditingProfile(true)} className="mt-4 rounded-xl border border-v2-blue/30 bg-v2-blue/[0.08] px-4 py-2.5 text-[12px] font-bold text-v2-blue">
              ✏️ Modifier mon profil
            </button>
          </Card>
        )}
      </main>

      {selectedJob && (
        <JobApplyModal job={selectedJob} user={user} profile={profile} onClose={() => setSelectedJob(null)}
          onApplied={() => {
            setSelectedJob(null);
            showToast("✅ Candidature envoyée");
            supabase.from("job_applications").select("*, jobs(title,company,city,contract_type,sector)").eq("applicant_id", user.id).order("created_at", { ascending: false }).then(({ data }) => setMyApplications(data || []));
          }} />
      )}

      <ChatWidget user={user} />
    </div>
  );
}

/* ── Éditeur de profil reconversion ─────────────────────── */
function ProProfileEditor({ user, profile, onSave, onToast }) {
  const [form, setForm] = useState({
    current_league: profile?.current_league || "",
    contract_end_date: profile?.contract_end_date ? new Date(profile.contract_end_date).toISOString().split("T")[0] : "",
    desired_sectors: profile?.desired_sectors || [],
    athlete_skills: profile?.athlete_skills || [],
    availability_date: profile?.availability_date ? new Date(profile.availability_date).toISOString().split("T")[0] : "",
    city: profile?.city || "",
  });
  const [saving, setSaving] = useState(false);

  const toggle = (field, id) =>
    setForm((p) => ({ ...p, [field]: p[field].includes(id) ? p[field].filter((x) => x !== id) : [...p[field], id] }));

  const save = async () => {
    setSaving(true);
    const updates = {
      current_league: form.current_league || null,
      contract_end_date: form.contract_end_date || null,
      desired_sectors: form.desired_sectors,
      athlete_skills: form.athlete_skills,
      availability_date: form.availability_date || null,
      city: form.city || null,
    };
    const { error } = await supabase.from("profiles").update(updates).eq("id", user.id);
    setSaving(false);
    if (error) { onToast("❌ " + error.message); return; }
    onSave({ ...profile, ...updates });
  };

  return (
    <Card className="mt-4">
      <Eyebrow>Mon profil reconversion</Eyebrow>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Ligue actuelle</label>
          <select value={form.current_league} onChange={(e) => setForm((p) => ({ ...p, current_league: e.target.value }))} className={`${inputCls} cursor-pointer`}>
            <option value="">—</option>
            {LEVELS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Ville</label>
          <input value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Fin de contrat</label>
          <input type="date" value={form.contract_end_date} onChange={(e) => setForm((p) => ({ ...p, contract_end_date: e.target.value }))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Disponibilité</label>
          <input type="date" value={form.availability_date} onChange={(e) => setForm((p) => ({ ...p, availability_date: e.target.value }))} className={inputCls} />
        </div>
      </div>

      <p className={`${labelCls} mt-4`}>Secteurs visés</p>
      <div className="flex flex-wrap gap-1.5">
        {SECTORS.filter((s) => s.id !== "autre").map((s) => (
          <button key={s.id} type="button" onClick={() => toggle("desired_sectors", s.id)}
            className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${form.desired_sectors.includes(s.id) ? "border-v2-cyan bg-v2-cyan text-white" : "border-v2-line bg-v2-field text-v2-muted"}`}>
            {s.label}
          </button>
        ))}
      </div>

      <p className={`${labelCls} mt-4`}>Compétences</p>
      <div className="flex flex-wrap gap-1.5">
        {ATHLETE_SKILLS.map((s) => (
          <button key={s.id} type="button" onClick={() => toggle("athlete_skills", s.id)}
            className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${form.athlete_skills.includes(s.id) ? "border-v2-green bg-v2-green text-white" : "border-v2-line bg-v2-field text-v2-muted"}`}>
            {s.label}
          </button>
        ))}
      </div>

      <button onClick={save} disabled={saving}
        className="mt-5 w-full rounded-xl py-3 text-[14px] font-extrabold text-white disabled:opacity-40"
        style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}>
        {saving ? "Enregistrement…" : "Enregistrer mon profil"}
      </button>
    </Card>
  );
}

/* ── Modale de candidature ──────────────────────────────── */
function JobApplyModal({ job, user, profile, onClose, onApplied }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setSending(true);
    setError("");
    const { error: dbErr } = await supabase.from("job_applications").insert({
      job_id: job.id,
      applicant_id: user.id,
      message: message.trim() || null,
      status: "pending",
    });
    setSending(false);
    if (dbErr) { setError(dbErr.message); return; }
    onApplied();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-5 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl border border-v2-line bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-extrabold">{job.title}</h3>
            <p className="mt-0.5 text-[12.5px] text-v2-muted">{job.companies?.name || job.company} · {job.city}</p>
          </div>
          <button onClick={onClose} className="text-v2-muted-2 hover:text-v2-text">✕</button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge tone="cyan">{job.contract_type}</Badge>
          {job.sector && <Badge tone="blue">{getSectorLabel(job.sector)}</Badge>}
          {job.handball_compatible && <Badge tone="green">Compatible handball</Badge>}
        </div>

        {job.description && (
          <p className="mt-4 max-h-40 overflow-y-auto text-[13px] leading-relaxed text-v2-muted">{job.description}</p>
        )}

        <label className={`${labelCls} mt-4`}>Votre message (optionnel)</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4}
          placeholder="Présentez-vous en quelques lignes…" className={`${inputCls} resize-none`} />

        {error && <p className="mt-2 text-[12px] text-red-500">{error}</p>}

        <button onClick={submit} disabled={sending}
          className="mt-4 w-full rounded-xl py-3 text-[14px] font-extrabold text-white disabled:opacity-40"
          style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}>
          {sending ? "Envoi…" : "Envoyer ma candidature"}
        </button>
      </div>
    </div>
  );
}
