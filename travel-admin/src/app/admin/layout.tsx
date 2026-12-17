import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import type { CurrentAdminDto } from "@/lib/types/api";

export const dynamic = "force-dynamic";

function getApiBaseUrl(): string {
  const apiBaseUrl =
    process.env.API_INTERNAL_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!apiBaseUrl) {
    throw new Error(
      "API_INTERNAL_BASE_URL or NEXT_PUBLIC_API_BASE_URL must be configured",
    );
  }
  return apiBaseUrl;
}
const API_BASE_URL = getApiBaseUrl();
const SESSION_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "admin_session";

function isCurrentAdmin(value: unknown): value is CurrentAdminDto {
  if (!value || typeof value !== "object") {
    return false;
  }

  const admin = value as Partial<CurrentAdminDto>;
  return (
    typeof admin.id === "string" &&
    typeof admin.email === "string" &&
    admin.isActive === true &&
    (admin.role === "admin" || admin.role === "editor")
  );
}

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const sessionCookie = (await cookies()).get(SESSION_COOKIE_NAME);
  if (!sessionCookie) {
    redirect("/login?error=session");
  }

  let admin: CurrentAdminDto | null = null;
  let verificationFailed = false;
  let unauthorized = false;

  try {
    const response = await fetch(
      `${API_BASE_URL.replace(/\/+$/, "")}/auth/me`,
      {
        headers: { cookie: `${SESSION_COOKIE_NAME}=${sessionCookie.value}` },
        cache: "no-store",
      },
    );

    if (response.status === 401 || response.status === 403) {
      unauthorized = true;
    } else if (response.ok) {
      const currentAdmin: unknown = await response.json();
      if (isCurrentAdmin(currentAdmin)) {
        admin = currentAdmin;
      } else {
        console.error("[admin-auth] Session verification returned an invalid response");
        verificationFailed = true;
      }
    } else {
      console.error("[admin-auth] Session verification failed", {
        status: response.status,
      });
      verificationFailed = true;
    }
  } catch (error) {
    console.error("[admin-auth] Could not reach the API to verify the session", {
      error: error instanceof Error ? error.message : "Unknown error",
    });
    verificationFailed = true;
  }

  if (unauthorized) {
    redirect("/login?error=session");
  }

  if (!admin) {
    return (
      <main className="grid min-h-screen place-items-center px-4">
        <section
          aria-labelledby="session-error-title"
          className="w-full max-w-lg rounded-2xl border border-surface-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h1
            id="session-error-title"
            className="text-xl font-semibold text-surface-950"
          >
            {verificationFailed
              ? "Unable to verify your admin session"
              : "Admin session is unavailable"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-surface-600">
            The admin API could not confirm your access. Check that the API is
            available, then reload this page.
          </p>
          <a
            href="/admin/dashboard"
            className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Try again
          </a>
        </section>
      </main>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="min-h-screen md:pl-64">
        <TopBar admin={admin} />
        <main className="mx-auto min-h-[calc(100vh-9rem)] w-full max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
