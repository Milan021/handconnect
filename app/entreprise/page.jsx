"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import Link from "next/link";
import { getSectorLabel, SECTORS } from "../../lib/sectors";
import { getSkillLabel } from "../../lib/skills";
import ChatWidget from "../../components/ChatWidget";
import NotificationBell from "../../components/NotificationBell";
import { Card, Chip, Eyebrow, Avatar } from "../../components/demo/ui";

const COMPANY_SIZES = [
  { value: "TPE", label: "TPE (< 10 salariés)" },
  { value: "PME", label: "PME (10-250 salariés)" },
  { value: "ETI", label: "ETI (250-5000 salariés)" },
  { value: "GE", label: "GE (> 5000 salariés)" },
];
const CONTRACT_TYPES = ["CDI", "CDD", "alternance", "stage", "interim", "mi-temps", "temps-partiel"];
const BENEFITS = ["prime", "logement", "formation", "horaires_flexibles", "titre_restaurant", "mutuelle", "teletravail"];
const RECONVERSION_PACKAGES = [
  { key: "none", label: "Aucun accompagnement", desc: "L'entreprise gère la reconversion en interne.", tone: "cyan" },
  { key: "basic", label: "Accompagnement de base", desc: "Bilan de compétences + 2 séances coaching (valeur ~800€).", tone: "blue" },
  { key: "complete", label: "Accompagnement complet", desc: "Bilan + 6 mois coaching + formation soft skills (valeur ~2 500€).", tone: "gold" },
];

const inputCls =
  "w-full rounded-xl border border-v2-line bg-v2-field px-3 py-2.5 text-[13px] text-v2-text outline-none transition-colors placeholder:text-v2-muted-2 focus:border-v2-cyan/60 disabled:opacity-50";
const labelCls = "mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.12em] text-v2-muted";

function Badge({ children, tone = "cyan" }) {
  return <Chip tone={tone} className="text-[10px]">{children}</Chip>;
}

export default function EntrepriseDashboard() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("company");
  const [toast, setToast] = useState("");

  const [myJobs, setMyJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [expandedJob, setExpandedJob] = useState(null);
  const [jobApplications, setJobApplications] = useState({});
  const [proPlayers, setProPlayers] = useState([]);
  const [playersLoading, setPlayersLoading] = useState(true);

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
      const { data } = await supabase.from("companies").select("*").eq("owner_id", user.id).maybeSingle();
      setCompany(data);
    })();
  }, [user]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setJobsLoading(true);
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .or(`author_id.eq.${user.id},company_id.in.(${company?.id || "00000000-0000-0000-0000-000000000000"})`)
        .order("created_at", { ascending: false });
      setMyJobs(data || []);
      setJobsLoading(false);
    })();
  }, [user, company]);

  useEffect(() => {
    if (!myJobs.length) return;
    (async () => {
      const ids = myJobs.map((j) => j.id);
      const { data } = await supabase
        .from("job_applications")
        .select("*, profiles(id,first_name,last_name,current_league,position,city,age,height_cm,athlete_skills,desired_sectors,bio_reconversion)")
        .in("job_id", ids)
        .order("created_at", { ascending: false });
      const grouped = {};
      (data || []).forEach((app) => {
        if (!grouped[app.job_id]) grouped[app.job_id] = [];
        grouped[app.job_id].push(app);
      });
      setJobApplications(grouped);
    })();
  }, [myJobs]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setPlayersLoading(true);
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("is_pro", true)
        .eq("searching_job", true)
        .order("created_at", { ascending: false })
        .limit(50);
      setProPlayers(data || []);
      setPlayersLoading(false);
    })();
  }, [user]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3500); };
  const handleLogout = async () => { await supabase.auth.signOut(); window.location.href = "/login"; };

  async function updateAppStatus(appId, newStatus) {
    const { error } = await supabase.from("job_applications").update({ status: newStatus }).eq("id", appId);
    if (!error) {
      setJobApplications((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((jid) => {
          next[jid] = next[jid].map((a) => (a.id === appId ? { ...a, status: newStatus } : a));
        });
        return next;
      });
      showToast("✅ Statut mis à jour");
    }
  }

  if (loading) {
    return <div className="flex min-h-dvh items-center justify-center bg-v2-board text-[13px] text-v2-muted">Chargement…</div>;
  }

  return (
    <div className="min-h-dvh bg-v2-board pb-16 text-v2-text">
      {toast && (
        <div className="fixed right-6 top-6 z-[9999] rounded-2xl border px-5 py-3.5 text-[13px] font-semibold backdrop-blur-xl"
          style={{ background: toast.startsWith("❌") ? "rgba(239,68,68,0.12)" : "rgba(5,150,105,0.12)", borderColor: toast.startsWith("❌") ? "rgba(239,68,68,0.3)" : "rgba(5,150,105,0.3)", color: toast.startsWith("❌") ? "#DC2626" : "#059669" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-v2-line bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl text-lg" style={{ background: "linear-gradient(135deg,#FF7A45,#C2410C)" }}>🏢</span>
            <div>
              <span className="font-display text-[18px] tracking-[0.03em]">HANDBALLCONNECT</span>
              <span className="ml-2 text-[9px] font-bold uppercase tracking-[0.16em] text-v2-muted-2">Espace Entreprise</span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <NotificationBell user={user} />
            <button onClick={handleLogout} className="rounded-lg border border-red-500/25 bg-red-500/[0.06] px-3 py-1.5 text-[11px] font-semibold text-red-500">Déconnexion</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-7">
        {/* Bienvenue */}
        <Card className="!mt-0" style={{ background: "linear-gradient(135deg,rgba(234,88,12,.08),rgba(46,107,240,.03))", borderColor: "rgba(234,88,12,.25)" }}>
          <div className="flex flex-wrap items-center gap-4">
            <span className="grid h-14 w-14 flex-none place-items-center rounded-2xl text-2xl" style={{ background: "rgba(234,88,12,.12)", border: "1px solid rgba(234,88,12,.3)" }}>🏢</span>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-[26px] leading-none tracking-[0.02em]">
                {company?.name || "Votre entreprise"}
              </h1>
              <p className="mt-1 text-[12.5px] text-v2-muted">
                {company ? `${getSectorLabel(company.sector) || ""} · ${company.city || ""}` : "Créez votre entreprise pour publier des offres"}
              </p>
            </div>
          </div>
        </Card>

        {/* Onglets */}
        <div className="mt-6 flex flex-wrap gap-1 border-b border-v2-line pb-3">
          {[
            { key: "company", label: "🏢 Mon entreprise" },
            { key: "offers", label: "📢 Mes offres", count: myJobs.length },
            { key: "players", label: "🤾 Profils handballeurs", count: proPlayers.length },
            { key: "new-offer", label: "➕ Publier une offre" },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] transition-colors ${activeTab === tab.key ? "bg-v2-orange/10 font-bold text-v2-orange" : "font-semibold text-v2-muted"}`}>
              {tab.label}
              {tab.count !== undefined && <span className={`rounded-full px-2 py-0.5 text-[10px] ${activeTab === tab.key ? "bg-v2-orange/20 text-v2-orange" : "bg-v2-field text-v2-muted-2"}`}>{tab.count}</span>}
            </button>
          ))}
        </div>

        {/* Onglet Entreprise */}
        {activeTab === "company" && (
          <div className="mt-5">
            <CompanyEditor user={user} company={company} onSave={(c) => { setCompany(c); showToast("✅ Entreprise enregistrée"); }} />
            <div className="mt-5">
              <SubscriptionBlock user={user} company={company} onPaid={() => showToast("✅ Abonnement activé")} />
            </div>
          </div>
        )}

        {/* Onglet Offres */}
        {activeTab === "offers" && (
          <div className="mt-5">
            {jobsLoading ? (
              <p className="py-16 text-center text-[13px] text-v2-muted">Chargement…</p>
            ) : myJobs.length === 0 ? (
              <Card className="py-14 text-center">
                <div className="mb-3 text-4xl">📢</div>
                <p className="text-[14px] text-v2-muted">Aucune offre publiée pour le moment.</p>
                <button onClick={() => setActiveTab("new-offer")} className="mt-4 rounded-xl px-5 py-2.5 text-[13px] font-extrabold text-white" style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)" }}>Publier ma première offre</button>
              </Card>
            ) : (
              <div className="flex flex-col gap-3">
                {myJobs.map((job) => {
                  const apps = jobApplications[job.id] || [];
                  const isOpen = expandedJob === job.id;
                  return (
                    <Card key={job.id}>
                      <button onClick={() => setExpandedJob(isOpen ? null : job.id)} className="flex w-full items-start justify-between gap-3 text-left">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge tone="cyan">{job.contract_type}</Badge>
                            {job.sector && <Badge tone="blue">{getSectorLabel(job.sector)}</Badge>}
                            {!job.is_active && <Badge tone="orange">Inactive</Badge>}
                          </div>
                          <h3 className="mt-1.5 text-[15px] font-bold">{job.title}</h3>
                          <p className="text-[12px] text-v2-muted">{job.city} · {new Date(job.created_at).toLocaleDateString("fr-FR")}</p>
                        </div>
                        <Chip tone={apps.length > 0 ? "green" : "cyan"} className="flex-none text-[10px]">{apps.length} candidature{apps.length > 1 ? "s" : ""}</Chip>
                      </button>

                      {isOpen && (
                        <div className="mt-4 border-t border-v2-line pt-4">
                          {apps.length === 0 ? (
                            <p className="text-[12.5px] text-v2-muted-2">Aucune candidature pour cette offre.</p>
                          ) : (
                            <div className="flex flex-col gap-2.5">
                              {apps.map((app) => {
                                const p = app.profiles || {};
                                return (
                                  <div key={app.id} className="rounded-xl border border-v2-line bg-v2-field p-3">
                                    <div className="flex items-center gap-3">
                                      <Avatar initials={`${(p.first_name?.[0] || "")}${(p.last_name?.[0] || "")}`.toUpperCase() || "?"} tone="cyan" size={36} radius={10} fontSize={12} />
                                      <div className="min-w-0 flex-1">
                                        <b className="text-[13px]">{p.first_name} {p.last_name}</b>
                                        <p className="text-[11px] text-v2-muted">
                                          {[p.current_league?.toUpperCase(), p.position, p.city, p.age ? `${p.age} ans` : null].filter(Boolean).join(" · ")}
                                        </p>
                                      </div>
                                      <Badge tone={app.status === "accepted" ? "green" : app.status === "rejected" ? "orange" : "cyan"}>
                                        {app.status === "pending" ? "En attente" : app.status === "seen" ? "Vue" : app.status === "accepted" ? "Acceptée" : "Refusée"}
                                      </Badge>
                                    </div>
                                    {app.message && <p className="mt-2 text-[12px] italic text-v2-muted">« {app.message} »</p>}
                                    <div className="mt-2.5 flex gap-2">
                                      {app.status !== "accepted" && <button onClick={() => updateAppStatus(app.id, "accepted")} className="rounded-lg border border-v2-green/30 bg-v2-green/[0.08] px-3 py-1.5 text-[11px] font-semibold text-v2-green">✓ Accepter</button>}
                                      {app.status !== "rejected" && <button onClick={() => updateAppStatus(app.id, "rejected")} className="rounded-lg border border-red-500/30 bg-red-500/[0.08] px-3 py-1.5 text-[11px] font-semibold text-red-500">✕ Refuser</button>}
                                      {app.status === "pending" && <button onClick={() => updateAppStatus(app.id, "seen")} className="rounded-lg border border-v2-line bg-v2-field px-3 py-1.5 text-[11px] font-semibold text-v2-muted">👁️ Vu</button>}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Onglet Profils handballeurs */}
        {activeTab === "players" && (
          <div className="mt-5">
            {playersLoading ? (
              <p className="py-16 text-center text-[13px] text-v2-muted">Chargement…</p>
            ) : proPlayers.length === 0 ? (
              <Card className="py-14 text-center">
                <div className="mb-3 text-4xl">🤾</div>
                <p className="text-[14px] text-v2-muted">Aucun profil de handballeur pro disponible pour le moment.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-3">
                {proPlayers.map((p) => (
                  <Card key={p.id} className="flex items-center gap-3">
                    <Avatar initials={`${(p.first_name?.[0] || "")}${(p.last_name?.[0] || "")}`.toUpperCase() || "?"} tone="blue" size={44} radius={13} fontSize={13} />
                    <div className="min-w-0 flex-1">
                      <b className="text-[14px]">{p.first_name} {p.last_name}</b>
                      <p className="mt-0.5 text-[12px] text-v2-muted">
                        {[p.current_league?.toUpperCase(), p.position, p.city, p.age ? `${p.age} ans` : null].filter(Boolean).join(" · ")}
                      </p>
                      {p.athlete_skills?.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {p.athlete_skills.slice(0, 4).map((s) => <Badge key={s} tone="green">{getSkillLabel(s)}</Badge>)}
                        </div>
                      )}
                    </div>
                    <Chip tone="gold" className="flex-none text-[10px]">Recherche emploi</Chip>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Onglet Nouvelle offre */}
        {activeTab === "new-offer" && (
          <div className="mt-5">
            <JobOfferForm user={user} company={company} onPublished={() => {
              showToast("✅ Offre publiée");
              setActiveTab("offers");
              supabase.from("jobs").select("*").or(`author_id.eq.${user.id},company_id.in.(${company?.id || "00000000-0000-0000-0000-000000000000"})`).order("created_at", { ascending: false }).then(({ data }) => setMyJobs(data || []));
            }} />
          </div>
        )}
      </main>

      <ChatWidget user={user} />
    </div>
  );
}

/* ── Éditeur d'entreprise ───────────────────────────────── */
function CompanyEditor({ user, company, onSave }) {
  const [form, setForm] = useState({
    name: company?.name || "",
    sector: company?.sector || "",
    size: company?.size || "PME",
    city: company?.city || "",
    region: company?.region || "",
    description: company?.description || "",
    why_athletes: company?.why_athletes || "",
    website: company?.website || "",
    contact_name: company?.contact_name || "",
    contact_email: company?.contact_email || "",
    contact_phone: company?.contact_phone || "",
  });
  const [saving, setSaving] = useState(false);
  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const save = async () => {
    setSaving(true);
    const payload = { ...form, owner_id: user.id };
    let result;
    if (company?.id) {
      result = await supabase.from("companies").update(payload).eq("id", company.id).select().single();
    } else {
      result = await supabase.from("companies").insert({ ...payload, plan: "free" }).select().single();
    }
    setSaving(false);
    if (result.error) { alert("Erreur: " + result.error.message); return; }
    onSave(result.data);
  };

  return (
    <Card>
      <Eyebrow style={{ color: "var(--color-v2-orange)" }}>🏢 {company ? "Modifier mon entreprise" : "Créer mon entreprise"}</Eyebrow>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div><label className={labelCls}>Nom de l'entreprise *</label><input value={form.name} onChange={(e) => upd("name", e.target.value)} placeholder="Ex: Securitas France" className={inputCls} /></div>
        <div><label className={labelCls}>Site web</label><input type="url" value={form.website} onChange={(e) => upd("website", e.target.value)} placeholder="https://www…" className={inputCls} /></div>
        <div><label className={labelCls}>Secteur *</label><select value={form.sector} onChange={(e) => upd("sector", e.target.value)} className={`${inputCls} cursor-pointer`}><option value="">— Choisir —</option>{SECTORS.filter((s) => s.id !== "autre").map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></div>
        <div><label className={labelCls}>Taille</label><select value={form.size} onChange={(e) => upd("size", e.target.value)} className={`${inputCls} cursor-pointer`}>{COMPANY_SIZES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
        <div><label className={labelCls}>Ville *</label><input value={form.city} onChange={(e) => upd("city", e.target.value)} placeholder="Lyon" className={inputCls} /></div>
        <div><label className={labelCls}>Région</label><input value={form.region} onChange={(e) => upd("region", e.target.value)} placeholder="Auvergne-Rhône-Alpes" className={inputCls} /></div>
      </div>
      <div className="mt-3"><label className={labelCls}>Description</label><textarea value={form.description} onChange={(e) => upd("description", e.target.value)} placeholder="Présentez votre entreprise…" rows={3} className={`${inputCls} resize-none`} /></div>
      <div className="mt-3"><label className={labelCls}>Pourquoi recruter des anciens handballeurs ?</label><textarea value={form.why_athletes} onChange={(e) => upd("why_athletes", e.target.value)} placeholder="Ce que vous valorisez dans le profil des sportifs…" rows={3} className={`${inputCls} resize-none`} /></div>

      <Eyebrow className="mt-5">✉️ Contact</Eyebrow>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <div><label className={labelCls}>Nom du contact</label><input value={form.contact_name} onChange={(e) => upd("contact_name", e.target.value)} className={inputCls} /></div>
        <div><label className={labelCls}>Email</label><input type="email" value={form.contact_email} onChange={(e) => upd("contact_email", e.target.value)} className={inputCls} /></div>
        <div><label className={labelCls}>Téléphone</label><input value={form.contact_phone} onChange={(e) => upd("contact_phone", e.target.value)} className={inputCls} /></div>
      </div>

      <button onClick={save} disabled={saving || !form.name || !form.sector || !form.city}
        className="mt-5 w-full rounded-xl py-3 text-[14px] font-extrabold text-white disabled:opacity-40"
        style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)" }}>
        {saving ? "Enregistrement…" : company ? "💾 Enregistrer" : "🚀 Créer mon entreprise"}
      </button>
    </Card>
  );
}

/* ── Formulaire d'offre ─────────────────────────────────── */
function JobOfferForm({ user, company, onPublished }) {
  const [form, setForm] = useState({
    title: "", description: "", contract_type: "CDI", sector: company?.sector || "",
    city: company?.city || "", salary_range: "", job_type: "reconversion",
    athlete_profile: "", experience_level: "debutant", benefits: [],
    handball_compatible: false, schedule_info: "", reconversion_package: "none",
  });
  const [saving, setSaving] = useState(false);
  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const toggleBenefit = (v) => setForm((p) => ({ ...p, benefits: p.benefits.includes(v) ? p.benefits.filter((x) => x !== v) : [...p.benefits, v] }));

  const save = async () => {
    if (!form.title || !form.description || !form.city) return;
    setSaving(true);
    const payload = { ...form, author_id: user.id, company_id: company?.id || null };
    const { error } = await supabase.from("jobs").insert(payload);
    setSaving(false);
    if (error) { alert("Erreur: " + error.message); return; }
    onPublished();
  };

  return (
    <Card>
      <Eyebrow style={{ color: "var(--color-v2-orange)" }}>📢 Nouvelle offre</Eyebrow>
      <div className="mt-4"><label className={labelCls}>Intitulé du poste *</label><input value={form.title} onChange={(e) => upd("title", e.target.value)} placeholder="Ex: Responsable sécurité événementielle" className={inputCls} /></div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div><label className={labelCls}>Entreprise</label><input value={company?.name || ""} disabled className={inputCls} /></div>
        <div><label className={labelCls}>Contrat *</label><select value={form.contract_type} onChange={(e) => upd("contract_type", e.target.value)} className={`${inputCls} cursor-pointer`}>{CONTRACT_TYPES.map((t) => <option key={t} value={t}>{t.toUpperCase()}</option>)}</select></div>
        <div><label className={labelCls}>Secteur</label><select value={form.sector} onChange={(e) => upd("sector", e.target.value)} className={`${inputCls} cursor-pointer`}><option value="">—</option>{SECTORS.filter((s) => s.id !== "autre").map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></div>
        <div><label className={labelCls}>Ville *</label><input value={form.city} onChange={(e) => upd("city", e.target.value)} className={inputCls} /></div>
        <div><label className={labelCls}>Rémunération</label><input value={form.salary_range} onChange={(e) => upd("salary_range", e.target.value)} placeholder="Ex: 2000-2500€ net/mois" className={inputCls} /></div>
        <div><label className={labelCls}>Expérience requise</label><select value={form.experience_level} onChange={(e) => upd("experience_level", e.target.value)} className={`${inputCls} cursor-pointer`}><option value="debutant">Débutant</option><option value="intermediaire">Intermédiaire</option><option value="confirme">Confirmé</option></select></div>
      </div>
      <div className="mt-3"><label className={labelCls}>Description du poste *</label><textarea value={form.description} onChange={(e) => upd("description", e.target.value)} placeholder="Décrivez le poste, les missions, l'équipe…" rows={4} className={`${inputCls} resize-none`} /></div>
      <div className="mt-3"><label className={labelCls}>Profil athlète recherché (optionnel)</label><textarea value={form.athlete_profile} onChange={(e) => upd("athlete_profile", e.target.value)} placeholder="Ex: Ancien sportif de haut niveau souhaité…" rows={2} className={`${inputCls} resize-none`} /></div>

      <p className={`${labelCls} mt-4`}>Avantages</p>
      <div className="flex flex-wrap gap-1.5">
        {BENEFITS.map((b) => (
          <button key={b} type="button" onClick={() => toggleBenefit(b)}
            className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${form.benefits.includes(b) ? "border-v2-green bg-v2-green text-white" : "border-v2-line bg-v2-field text-v2-muted"}`}>
            {b.replace("_", " ")}
          </button>
        ))}
      </div>

      <div onClick={() => upd("handball_compatible", !form.handball_compatible)}
        className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3"
        style={{ borderColor: form.handball_compatible ? "rgba(5,150,105,.3)" : "var(--color-v2-line)", background: form.handball_compatible ? "rgba(5,150,105,.06)" : "var(--color-v2-field)" }}>
        <div className="relative h-5 w-9 rounded-full transition-colors" style={{ background: form.handball_compatible ? "var(--color-v2-green)" : "rgba(11,21,38,.15)" }}>
          <div className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all" style={{ left: form.handball_compatible ? 18 : 2 }} />
        </div>
        <span className="text-[12px] font-semibold" style={{ color: form.handball_compatible ? "var(--color-v2-green)" : "var(--color-v2-muted)" }}>Horaires compatibles avec la pratique du handball</span>
      </div>
      {form.handball_compatible && <div className="mt-3"><label className={labelCls}>Précisions horaires</label><input value={form.schedule_info} onChange={(e) => upd("schedule_info", e.target.value)} placeholder="Ex: Mi-temps possible, horaires décalés" className={inputCls} /></div>}

      <p className={`${labelCls} mt-4`}>Accompagnement reconversion offert au joueur</p>
      <div className="flex flex-col gap-2">
        {RECONVERSION_PACKAGES.map((pkg) => (
          <div key={pkg.key} onClick={() => upd("reconversion_package", pkg.key)}
            className="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors"
            style={{ borderColor: form.reconversion_package === pkg.key ? `var(--color-v2-${pkg.tone})` : "var(--color-v2-line)", background: form.reconversion_package === pkg.key ? `color-mix(in srgb, var(--color-v2-${pkg.tone}) 8%, transparent)` : "var(--color-v2-field)" }}>
            <div className="grid h-5 w-5 flex-none place-items-center rounded-full border-2" style={{ borderColor: form.reconversion_package === pkg.key ? `var(--color-v2-${pkg.tone})` : "var(--color-v2-muted-2)" }}>
              {form.reconversion_package === pkg.key && <div className="h-2.5 w-2.5 rounded-full" style={{ background: `var(--color-v2-${pkg.tone})` }} />}
            </div>
            <div>
              <div className="text-[13px] font-bold" style={{ color: form.reconversion_package === pkg.key ? `var(--color-v2-${pkg.tone})` : "var(--color-v2-text)" }}>{pkg.label}</div>
              <div className="mt-0.5 text-[11px] text-v2-muted">{pkg.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <button onClick={save} disabled={saving || !form.title || !form.description || !form.city}
        className="mt-5 w-full rounded-xl py-3 text-[14px] font-extrabold text-white disabled:opacity-40"
        style={{ background: "linear-gradient(135deg,var(--color-v2-orange),#E85A17)" }}>
        {saving ? "Publication…" : "📢 Publier l'offre"}
      </button>
    </Card>
  );
}

/* ── Bloc abonnement (paywall Stripe) ───────────────────── */
function SubscriptionBlock({ user, company, onPaid }) {
  const [loading, setLoading] = useState(false);

  const startCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, companyId: company?.id, email: user.email }),
      });
      const checkout = await res.json();
      if (checkout.url) {
        window.location.href = checkout.url;
      } else {
        alert("Erreur de paiement : " + (checkout.error || "inconnue"));
        setLoading(false);
      }
    } catch (err) {
      alert("Erreur de connexion");
      setLoading(false);
    }
  };

  const isPaid = company?.plan && company.plan !== "free";

  return (
    <Card style={{ borderColor: isPaid ? "rgba(5,150,105,.3)" : "rgba(184,137,43,.3)" }}>
      <div className="flex items-center justify-between">
        <Eyebrow style={{ color: isPaid ? "var(--color-v2-green)" : "var(--color-v2-gold)" }}>
          {isPaid ? "✓ Abonnement actif" : "⭐ Passer au plan Entreprise"}
        </Eyebrow>
        {isPaid && <Badge tone="green">{company.plan}</Badge>}
      </div>
      {!isPaid ? (
        <>
          <p className="mt-2 text-[13px] leading-relaxed text-v2-muted">
            Débloquez la publication illimitée d'offres, l'accès aux profils de handballeurs pro en reconversion,
            et la mise en avant de vos annonces.
          </p>
          <button onClick={startCheckout} disabled={loading}
            className="mt-4 w-full rounded-xl py-3 text-[14px] font-extrabold text-white disabled:opacity-40"
            style={{ background: "linear-gradient(135deg,var(--color-v2-gold),#B8892B)" }}>
            {loading ? "Redirection…" : "⭐ Activer l'abonnement Entreprise"}
          </button>
        </>
      ) : (
        <p className="mt-2 text-[13px] text-v2-muted">Votre abonnement est actif. Merci de votre confiance !</p>
      )}
    </Card>
  );
}
