import { ShieldCheck } from "lucide-react";

export function TopBar() {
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
        <div className="flex shrink-0 items-center gap-2 rounded-full border border-surface-200 bg-white px-3 py-1.5">
          <ShieldCheck size={16} className="text-brand-600" aria-hidden="true" />
          <span className="text-xs font-semibold text-surface-700">
            Admin workspace
          </span>
          </div>
      </div>
    </header>
  );
}
