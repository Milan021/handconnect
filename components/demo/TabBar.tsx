"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { href: string; label: string; icon: (active: boolean) => React.ReactNode };

const stroke = (active: boolean) => (active ? "#3AD8F0" : "currentColor");

const icons = {
  home: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />
    </svg>
  ),
  card: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="11" r="2.2" />
      <path d="M5.5 17c.7-1.8 2-2.7 3.5-2.7s2.8.9 3.5 2.7M15 9h4M15 13h4" />
    </svg>
  ),
  send: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 18-7-7 18-2.5-7.5Z" />
    </svg>
  ),
  kanban: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="4" width="5.5" height="16" rx="2" />
      <rect x="9.5" y="4" width="5.5" height="10" rx="2" />
      <rect x="16" y="4" width="5.5" height="7" rx="2" />
    </svg>
  ),
  stopwatch: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5M9 2h6" />
    </svg>
  ),
  chat: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4c-1.5 0-3-.4-4.2-1L3 21l1.2-4.3A8.4 8.4 0 1 1 21 11.5Z" />
    </svg>
  ),
  trophy: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8m-4-4v4M7 4h10v6a5 5 0 0 1-10 0Z" />
      <path d="M7 6H4a2 2 0 0 0 0 4h3m10-4h3a2 2 0 0 1 0 4h-3" />
    </svg>
  ),
  user: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-3.6 4.5-5.5 8-5.5s6.5 1.9 8 5.5" />
    </svg>
  ),
  shield: (a: boolean) => (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke(a)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4.5 6v5c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10V6Z" />
    </svg>
  ),
};

const playerTabs: Tab[] = [
  { href: "/demo/joueur", label: "Accueil", icon: icons.home },
  { href: "/demo/joueur/carte", label: "Carte", icon: icons.card },
  { href: "/demo/joueur/annonces", label: "Annonces", icon: icons.send },
  { href: "/demo/joueur/mercato", label: "Mercato", icon: icons.stopwatch },
  { href: "/demo/joueur/profil", label: "Profil", icon: icons.user },
];

const clubTabs: Tab[] = [
  { href: "/demo/club/pipeline", label: "Pipeline", icon: icons.kanban },
  { href: "/demo/club/matchs", label: "Matchs", icon: icons.trophy },
  { href: "/demo/club/annonces", label: "Annonces", icon: icons.send },
  { href: "/demo/club/messages", label: "Messages", icon: icons.chat },
  { href: "/demo/club/mercato", label: "Mercato", icon: icons.stopwatch },
  { href: "/demo/club/profil", label: "Club", icon: icons.shield },
];

const agentTabs: Tab[] = [
  { href: "/demo/agent/prospection", label: "Prospection", icon: icons.kanban },
  { href: "/demo/agent/annonces", label: "Annonces", icon: icons.send },
  { href: "/demo/agent/messages", label: "Messages", icon: icons.chat },
  { href: "/demo/agent/profil", label: "Agent", icon: icons.user },
];

export function TabBar() {
  const pathname = usePathname();

  const tabs = pathname.startsWith("/demo/club")
    ? clubTabs
    : pathname.startsWith("/demo/agent")
      ? agentTabs
      : pathname.startsWith("/demo/joueur")
        ? playerTabs
        : null;

  // Pas de tab bar sur l'écran de choix de rôle
  if (!tabs) return null;

  return (
    <nav className="fixed bottom-0 left-1/2 z-20 flex h-[88px] w-full max-w-[420px] -translate-x-1/2 items-start border-t border-v2-line bg-white/90 px-2 pt-3 shadow-[0_-8px_30px_-15px_rgba(13,30,58,.15)] backdrop-blur-xl">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-1 flex-col items-center gap-[5px] text-[10px] font-bold ${
              active ? "text-v2-cyan" : "text-v2-muted-2"
            }`}
          >
            <span
              className={`h-[3px] w-[18px] rounded-full ${active ? "bg-v2-cyan" : "bg-transparent"}`}
            />
            {tab.icon(active)}
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
