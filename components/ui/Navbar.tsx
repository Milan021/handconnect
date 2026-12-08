"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/ui/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLang } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();

  // La landing éditoriale (/) et les écrans V2 (/app) ont leur propre chrome
  if (pathname === "/" || pathname.startsWith("/app")) return null;

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/emploi", label: t("nav.jobs") },
    { href: "/tarifs", label: t("nav.pricing") },
    { href: "/app", label: t("nav.demo") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "#0E1B33" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="inline-flex items-center gap-2.5 transition-transform hover:scale-[1.02]" style={{ color: "#fff" }}>
          <LogoMark size={28} color="#fff" />
          <span className="font-display text-[18px] tracking-[0.03em]">HANDBALLCONNECT</span>
        </Link>

        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors sm:block"
              style={{
                color: pathname === link.href ? "#fff" : "rgba(255,255,255,.6)",
                background: pathname === link.href ? "rgba(255,255,255,.1)" : "transparent",
              }}
            >
              {link.label}
            </Link>
          ))}
          <span className="mx-1 hidden sm:inline-flex"><LanguageSwitcher tone="light" /></span>
          <Link
            href="/login"
            className="ml-1 hidden rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors hover:text-white sm:block"
            style={{ color: "rgba(255,255,255,.6)" }}
          >
            {t("nav.login")}
          </Link>
          <Link
            href="/register"
            className="ml-2 rounded-xl px-4 py-2 text-[13px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
            style={{ background: "#E8590C" }}
          >
            {t("nav.signup")}
          </Link>
        </div>
      </div>
    </nav>
  );
}
