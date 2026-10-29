"use client";

import { useCallback, useEffect, useState } from "react";
import { ADMIN_API } from "@/lib/api/admin";
import type { SiteSettingsAdminDto } from "@/lib/types/api";
import { Button } from "../ui/Button";
import { ErrorState, LoadingState } from "../states/EmptyState";

type SettingsForm = Omit<
  SiteSettingsAdminDto,
  "id" | "createdAt" | "updatedAt" | "deletedAt"
>;

const emptySettings: SettingsForm = {
  siteName: "",
  tagline: "",
  logoUrl: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
  mapEmbed: "",
  socials: {},
  heroTitle: "",
  heroSubtitle: "",
  seoTitle: "",
  seoDescription: "",
  faviconUrl: "",
};

const fieldClass =
  "w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-brand-500";

export function SystemSettings() {
  const [settings, setSettings] = useState<SettingsForm>(emptySettings);
  const [socialsJson, setSocialsJson] = useState("{}");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const current = await ADMIN_API.siteSettings();
      if (!current) {
        setSettings(emptySettings);
        setSocialsJson("{}");
        return;
      }
      const {
        id: _id,
        createdAt: _createdAt,
        updatedAt: _updatedAt,
        ...data
      } = current;
      setSettings({ ...emptySettings, ...data });
      setSocialsJson(JSON.stringify(data.socials ?? {}, null, 2));
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to load site settings.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setField = (key: keyof SettingsForm, value: string) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    let socials: Record<string, string | null>;
    try {
      const parsed: unknown = JSON.parse(socialsJson);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Social links must be a JSON object.");
      }
      if (
        Object.values(parsed).some(
          (value) => value !== null && typeof value !== "string",
        )
      ) {
        throw new Error("Each social link must be a URL string or null.");
      }
      socials = parsed as Record<string, string | null>;
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Social links must be valid JSON.",
      );
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const saved = await ADMIN_API.updateSiteSettings({
        ...settings,
        socials,
        seo: {
          seoTitle: settings.seoTitle || null,
          seoDescription: settings.seoDescription || null,
        },
      });
      setSettings((current) => ({
        ...current,
        seoTitle: saved.seoTitle,
        seoDescription: saved.seoDescription,
      }));
      setMessage("Site settings saved.");
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to save site settings.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState message="Loading site settings..." />;
  if (error && !settings.siteName) {
    return <ErrorState description={error} onRetry={() => void load()} />;
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {message && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {message}
        </p>
      )}
      <fieldset disabled={saving} className="space-y-6 disabled:opacity-70">
        <section className="space-y-4 rounded-2xl border border-surface-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-surface-900">
            Website identity
          </h2>
          <Field
            label="Site name"
            value={settings.siteName}
            onChange={(value) => setField("siteName", value)}
            required
          />
          <Field
            label="Tagline"
            value={settings.tagline}
            onChange={(value) => setField("tagline", value)}
            required
          />
          <Field
            label="Logo URL"
            value={settings.logoUrl ?? ""}
            onChange={(value) => setField("logoUrl", value)}
            type="url"
          />
          <Field
            label="Favicon URL"
            value={settings.faviconUrl ?? ""}
            onChange={(value) => setField("faviconUrl", value)}
            type="url"
          />
        </section>

        <section className="space-y-4 rounded-2xl border border-surface-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-surface-900">
            Contact information
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Email"
              value={settings.email ?? ""}
              onChange={(value) => setField("email", value)}
              type="email"
            />
            <Field
              label="Phone"
              value={settings.phone ?? ""}
              onChange={(value) => setField("phone", value)}
              type="tel"
            />
            <Field
              label="WhatsApp"
              value={settings.whatsapp ?? ""}
              onChange={(value) => setField("whatsapp", value)}
              type="tel"
            />
            <Field
              label="Business hours"
              value={settings.hours ?? ""}
              onChange={(value) => setField("hours", value)}
            />
          </div>
          <TextArea
            label="Address"
            value={settings.address ?? ""}
            onChange={(value) => setField("address", value)}
          />
          <TextArea
            label="Map embed HTML"
            value={settings.mapEmbed ?? ""}
            onChange={(value) => setField("mapEmbed", value)}
          />
          <TextArea
            label="Social links (JSON)"
            value={socialsJson}
            onChange={setSocialsJson}
            rows={5}
          />
        </section>

        <section className="space-y-4 rounded-2xl border border-surface-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-surface-900">
            Homepage and default SEO
          </h2>
          <Field
            label="Hero title"
            value={settings.heroTitle}
            onChange={(value) => setField("heroTitle", value)}
            required
          />
          <TextArea
            label="Hero subtitle"
            value={settings.heroSubtitle ?? ""}
            onChange={(value) => setField("heroSubtitle", value)}
          />
          <Field
            label="Default SEO title"
            value={settings.seoTitle ?? ""}
            onChange={(value) => setField("seoTitle", value)}
          />
          <TextArea
            label="Default meta description"
            value={settings.seoDescription ?? ""}
            onChange={(value) => setField("seoDescription", value)}
          />
        </section>
      </fieldset>

      <div className="flex justify-end">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save settings"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-surface-700"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClass}
        required={required}
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-surface-700"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        className={fieldClass}
      />
    </div>
  );
}
