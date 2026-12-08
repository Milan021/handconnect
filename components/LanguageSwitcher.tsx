"use client";

import { useLang } from "@/lib/i18n";

export function LanguageSwitcher({ tone = "light" }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className="inline-flex items-center rounded-full p-0.5 text-[11px] font-bold"
      style={{ background: tone === "light" ? "rgba(255,255,255,.12)" : "rgba(11,21,38,.08)" }}
    >
      {["fr", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className="rounded-full px-2.5 py-1 uppercase transition-colors"
          style={
            lang === l
              ? { background: tone === "light" ? "#fff" : "#0E1B33", color: tone === "light" ? "#0E1B33" : "#fff" }
              : { color: tone === "light" ? "rgba(255,255,255,.6)" : "rgba(11,21,38,.5)" }
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
}
