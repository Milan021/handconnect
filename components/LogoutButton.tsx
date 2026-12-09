"use client";

import { supabase } from "@/lib/supabase";

export function LogoutButton({ className }: { className?: string }) {
  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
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
