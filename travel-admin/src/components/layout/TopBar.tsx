"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import type { CurrentAdminDto } from "@/lib/types/api";
import { ADMIN_API } from "@/lib/api/admin";

export function TopBar({ admin }: { admin: CurrentAdminDto }) {
  const router = useRouter();
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setLogoutError("");
    setIsLoggingOut(true);
    try {
      await ADMIN_API.logout();
      router.replace("/login");
      router.refresh();
    } catch {
      setLogoutError("Could not sign out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-surface-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-screen-2xl items-center justify-between gap-3 pl-16 pr-4 sm:px-6 md:px-8">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-surface-900">
            Content &amp; site management
          </p>
          <p className="hidden text-xs text-surface-500 sm:block">
            Qubic International Travel
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-surface-200 bg-white px-3 py-1.5 sm:flex">
            <ShieldCheck
              size={16}
              className="text-brand-600"
              aria-hidden="true"
            />
            <span className="max-w-40 truncate text-xs font-semibold text-surface-700">
              {admin.name || admin.email}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-surface-200 bg-white px-3 text-sm font-semibold text-surface-700 transition hover:bg-surface-50 disabled:opacity-60"
          >
            <LogOut size={16} aria-hidden="true" />
            <span>{isLoggingOut ? "Signing out…" : "Sign out"}</span>
          </button>
        </div>
      </div>
      {logoutError && (
        <p
          role="alert"
          className="border-t border-red-100 bg-red-50 px-4 py-2 text-right text-xs text-red-800"
        >
          {logoutError}
        </p>
      )}
    </header>
  );
}
