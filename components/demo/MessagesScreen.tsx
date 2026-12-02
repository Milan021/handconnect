"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Chip, Card, Avatar, Pill } from "@/components/demo/ui";
import { conversations as demoConversations } from "@/lib/demo/data";
import { getSessionUser } from "@/lib/playerProfile";
import { loadConversations, formatRelative } from "@/lib/chat";

const tones = ["blue", "cyan", "orange", "green", "gold"] as const;

const TYPE_LABELS: Record<string, string> = {
  joueur: "Joueur",
  club: "Club",
  coach: "Coach",
  joueur_pro: "Joueur pro",
  entreprise: "Entreprise",
};

type RealConv = {
  id: string;
  otherId: string;
  name: string;
  userType: string;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
};

function initialsOf(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "?"
  );
}

export function MessagesScreen({ basePath }: { basePath: string }) {
  const [mode, setMode] = useState<"loading" | "demo" | "real">("loading");
  const [realConvs, setRealConvs] = useState<RealConv[]>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    (async () => {
      const user = await getSessionUser();
      if (!user) {
        setMode("demo");
        return;
      }
      const load = async () => {
        try {
          setRealConvs(await loadConversations(user.id));
        } catch (e) {
          console.error(e);
        }
      };
      await load();
      setMode("real");
      interval = setInterval(load, 30_000);
    })();
    return () => clearInterval(interval);
  }, []);

  const isReal = mode === "real";
  const displayConvs = isReal
    ? realConvs.map((c, i) => ({
        id: c.id,
        title: c.name,
        subtitle: TYPE_LABELS[c.userType] || c.userType,
        preview: c.lastMessage,
        time: formatRelative(c.lastMessageAt),
        unread: c.unread,
        initials: initialsOf(c.name),
        tone: tones[i % tones.length],
      }))
    : demoConversations.map((c) => ({
        id: c.id,
        title: c.club,
        subtitle: c.contact,
        preview: c.lastMessage,
        time: c.time,
        unread: c.unread,
        initials: c.clubShort,
        tone: c.tone as (typeof tones)[number],
      }));
  const unreadTotal = displayConvs.reduce((n, c) => n + c.unread, 0);

  return (
    <main className="pt-6">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[22px] font-extrabold tracking-tight">Messages</h1>
        {unreadTotal > 0 && <Chip tone="orange">{unreadTotal} non lus</Chip>}
      </div>

      {!isReal && mode === "demo" && (
        <Link
          href="/login"
          className="mt-3.5 flex items-center gap-3 rounded-2xl border border-v2-cyan/30 px-4 py-3"
          style={{ background: "linear-gradient(120deg,rgba(14,116,144,.10),rgba(14,116,144,.03))" }}
        >
          <span className="text-lg">💬</span>
          <p className="flex-1 text-[12.5px] leading-snug text-v2-muted">
            <b className="text-v2-text">Mode démo.</b> Connecte-toi pour ta vraie
            messagerie instantanée.
          </p>
          <span className="text-[13px] font-bold text-v2-cyan">→</span>
        </Link>
      )}

      {/* Recherche */}
      <div className="mt-3.5 flex items-center gap-2.5 rounded-[14px] border border-v2-line bg-v2-field px-3.5 py-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(11,21,38,.4)" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="text-[13.5px] text-v2-muted-2">Club, contact…</span>
      </div>

      {/* Conversations */}
      <div className="mt-4 flex flex-col gap-2.5">
        {mode === "loading" && (
          <p className="py-10 text-center text-[13px] text-v2-muted">Chargement…</p>
        )}

        {isReal && realConvs.length === 0 && (
          <Card className="py-8 text-center">
            <p className="text-[13.5px] font-semibold">Aucune conversation pour l'instant</p>
            <p className="mt-1 text-[12px] text-v2-muted">
              Postule à une annonce ou contacte un club — la conversation se crée automatiquement.
            </p>
            <Link
              href="/demo/joueur/annonces"
              className="mt-4 inline-block rounded-[12px] px-5 py-2.5 text-[12.5px] font-extrabold text-white"
              style={{ background: "linear-gradient(135deg,var(--color-v2-cyan),#0891B2)" }}
            >
              Voir les annonces
            </Link>
          </Card>
        )}

        {displayConvs.map((c) => (
          <Link key={c.id} href={`${basePath}/${c.id}`} className="block">
            <Card
              className="flex items-center gap-3 !p-3.5"
              style={c.unread > 0 ? { borderColor: "rgba(14,116,144,.35)" } : undefined}
            >
              <Avatar initials={c.initials} tone={c.tone} size={46} radius={14} fontSize={13} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <b className="truncate text-[13.5px]">{c.title}</b>
                  <span className="flex-none text-[10.5px] text-v2-muted-2">{c.time}</span>
                </div>
                <p className="text-[11px] text-v2-muted">{c.subtitle}</p>
                <div className="mt-1 flex items-center gap-2">
                  <p className={`flex-1 truncate text-[12px] ${c.unread > 0 ? "font-semibold text-v2-text" : "text-v2-muted"}`}>
                    {c.preview}
                  </p>
                  {c.unread > 0 && (
                    <span className="grid h-[18px] min-w-[18px] flex-none place-items-center rounded-full bg-v2-orange px-1 text-[10px] font-extrabold text-white">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 px-1">
        <Pill className="text-[11px]">Réponds en &lt; 24 h : tu signes 2× plus vite</Pill>
      </div>
    </main>
  );
}
