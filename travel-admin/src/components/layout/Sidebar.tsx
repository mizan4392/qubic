"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  ChevronRight,
  Folder,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Users,
  X,
} from "lucide-react";

const adminLinks = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/services", label: "Services", icon: Users },
  { href: "/admin/destinations", label: "Destinations", icon: MapPin },
  { href: "/admin/guides", label: "Guide articles", icon: BookOpen },
  { href: "/admin/faqs", label: "FAQs", icon: MessageCircle },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/pages", label: "Content pages", icon: Folder },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/seo", label: "SEO review", icon: Search },
  { href: "/admin/settings", label: "Site settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="admin-sidebar"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed left-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200 bg-white text-surface-700 shadow-sm transition hover:bg-surface-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-surface-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Admin navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-[min(18rem,85vw)] flex-col border-r border-surface-200 bg-white transition-transform duration-200 md:w-64 md:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <Link
          href="/admin/dashboard"
          onClick={() => setIsOpen(false)}
          className="flex h-[4.5rem] items-center gap-3 border-b border-surface-200 px-6"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-brand">
            <ShieldCheck size={19} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-surface-950">
              Qubic Travel
            </span>
            <span className="block text-xs text-surface-500">Admin workspace</span>
          </span>
        </Link>

        <div className="px-4 pb-2 pt-7">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-surface-400">
            Manage
          </p>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
          {adminLinks.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== "/admin/dashboard" && pathname.startsWith(`${href}/`));

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand-50 text-brand-700"
                    : "text-surface-600 hover:bg-surface-50 hover:text-surface-950"
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={active ? 2.2 : 1.8}
                  className={active ? "text-brand-600" : "text-surface-400 group-hover:text-surface-600"}
                  aria-hidden="true"
                />
                <span className="flex-1">{label}</span>
                {active && <ChevronRight size={15} aria-hidden="true" />}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-surface-200 p-4">
          <div className="rounded-xl bg-surface-50 p-3">
            <p className="text-xs font-semibold text-surface-800">Content management</p>
            <p className="mt-1 text-xs leading-5 text-surface-500">
              Keep your travel information current across the site.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
