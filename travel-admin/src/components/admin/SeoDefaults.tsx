"use client";

import { useEffect, useState } from "react";
import { ADMIN_API } from "@/lib/api/admin";
import type { SiteSettingsAdminDto } from "@/lib/types/api";
import { ErrorState, LoadingState } from "@/components/states/EmptyState";

export function SeoDefaults() {
  const [settings, setSettings] = useState<SiteSettingsAdminDto | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    ADMIN_API.siteSettings()
      .then((result) => {
        if (active) setSettings(result);
      })
      .catch((reason: unknown) => {
        if (active)
          setError(
            reason instanceof Error
              ? reason.message
              : "Unable to load metadata defaults.",
          );
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) return <ErrorState description={error} />;
  if (!loaded) return <LoadingState message="Loading metadata defaults..." />;

  return (
    <dl className="mt-5 grid gap-4 border-t border-surface-100 pt-4 sm:grid-cols-2">
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-surface-500">
          Default title
        </dt>
        <dd className="mt-1 break-words text-sm text-surface-800">
          {settings?.seoTitle || "Not set"}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wide text-surface-500">
          Default description
        </dt>
        <dd className="mt-1 break-words text-sm text-surface-800">
          {settings?.seoDescription || "Not set"}
        </dd>
      </div>
    </dl>
  );
}
