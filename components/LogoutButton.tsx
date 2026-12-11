"use client";

import { supabase } from "@/lib/supabase";

export function LogoutButton({ className }: { className?: string }) {
  const logout = async () => {
    try {
      await supabase.auth.signOut({ scope: "local" });
    } catch (e) {
      console.error("Sign out error:", e);
    } finally {
      window.location.replace("/login");
    }
  };
  return (
    <button
      type="button"
      onClick={logout}
      className={
        className ||
        "mt-4 flex w-full items-center justify-center gap-2 rounded-[14px] border border-red-500/25 bg-red-500/[0.06] py-3 text-[13px] font-bold text-red-500 transition-colors hover:bg-red-500/[0.12]"
      }
    >
      🚪 Se déconnecter
    </button>
  );
}
