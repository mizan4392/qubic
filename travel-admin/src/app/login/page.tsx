"use client";

import { FormEvent, useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { ADMIN_API } from "@/lib/api/admin";
import { ApiError } from "@/lib/api/client";

type LoginFeedback = {
  type: "error" | "success";
  message: string;
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState<LoginFeedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");
    if (error === "session") {
      setFeedback({
        type: "error",
        message:
          "Your login was accepted, but the admin app could not verify the session. Check the API cookie domain and cookie name settings.",
      });
    }
    setIsHydrated(true);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    let failedAt: "login" | "session verification" = "login";
    try {
      await ADMIN_API.login({ email: email.trim(), password });
      failedAt = "session verification";
      await ADMIN_API.me();
      setFeedback({
        type: "success",
        message: "Signed in successfully. Opening the admin panel…",
      });
      await new Promise<void>((resolve) => window.setTimeout(resolve, 700));
      window.location.replace("/admin/dashboard");
    } catch (cause) {
      console.error("[admin-auth] Login flow failed", {
        step: failedAt,
        status: cause instanceof ApiError ? cause.status : undefined,
        error: cause instanceof Error ? cause.message : "Unknown error",
      });
      const message =
        cause instanceof ApiError
          ? cause.message
          : cause instanceof Error
            ? `Login failed: ${cause.message}`
            : "Login failed. Check your connection and try again.";
      setFeedback({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-surface-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-surface-200 bg-white p-6 shadow-xl shadow-surface-900/5 sm:p-8">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
            <ShieldCheck size={23} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-surface-950">Qubic Travel</p>
            <p className="text-xs text-surface-500">Admin workspace</p>
          </div>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-surface-950">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-6 text-surface-600">
          Sign in with your authorized admin account to continue.
        </p>

        <form method="post" onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-surface-800"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-h-11 w-full rounded-xl border border-surface-300 bg-white px-3.5 text-sm text-surface-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-surface-800"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="min-h-11 w-full rounded-xl border border-surface-300 bg-white px-3.5 text-sm text-surface-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          {feedback && (
            <p
              role={feedback.type === "error" ? "alert" : "status"}
              className={`rounded-xl border px-3.5 py-3 text-sm ${
                feedback.type === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-green-200 bg-green-50 text-green-800"
              }`}
            >
              {feedback.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !isHydrated}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {!isHydrated
              ? "Preparing sign-in…"
              : isSubmitting
              ? feedback?.type === "success"
                ? "Opening admin…"
                : "Signing in…"
              : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
