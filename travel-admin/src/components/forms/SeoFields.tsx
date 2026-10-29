import { Toggle } from "../ui/Toggle"
import { SeoPreview } from "./SeoPreview"

interface SeoFieldsProps {
  value: {
    seoTitle?: string | null
    seoDescription?: string | null
    seoImage?: string | null
  }
  onChange: (seo: { seoTitle?: string | null; seoDescription?: string | null; seoImage?: string | null }) => void
  noindex?: boolean
  onNoindexChange: (noindex: boolean) => void
  noindexSupported?: boolean
  defaults?: { title?: string | null; description?: string | null; image?: string | null }
  siteName?: string
  warnings?: string[]
}

export function SeoFields({
  value,
  onChange,
  noindex,
  onNoindexChange,
  noindexSupported = false,
  defaults,
  siteName,
  warnings = [],
}: SeoFieldsProps) {
  const update = (key: "seoTitle" | "seoDescription" | "seoImage", val: string | null) => {
    onChange({ ...value, [key]: val })
  }

  return (
    <div className="space-y-5 rounded-xl border border-surface-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-surface-900">SEO settings</h3>
          <p className="mt-0.5 text-xs text-surface-500">
            Leave fields blank to fall back to defaults.
          </p>
        </div>
        <Toggle
          checked={noindex ?? false}
          onChange={onNoindexChange}
          label="Noindex"
          description={
            noindexSupported
              ? "Ask search engines not to index this page."
              : "Unavailable: the API does not currently persist this setting."
          }
          disabled={!noindexSupported}
        />
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="seoTitle" className="block text-sm font-medium text-surface-700">
            SEO title
          </label>
          <input
            id="seoTitle"
            type="text"
            value={value.seoTitle ?? ""}
            onChange={(e) => update("seoTitle", e.target.value || null)}
            placeholder={defaults?.title ?? undefined}
            className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <p className="text-xs text-surface-400">
            Recommended 50-60 characters. Current: {value.seoTitle?.length ?? defaults?.title?.length ?? 0}
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="seoDescription" className="block text-sm font-medium text-surface-700">
            Meta description
          </label>
          <textarea
            id="seoDescription"
            value={value.seoDescription ?? ""}
            onChange={(e) => update("seoDescription", e.target.value || null)}
            placeholder={defaults?.description ?? undefined}
            rows={3}
            className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <p className="text-xs text-surface-400">
            Recommended 120-160 characters. Current: {value.seoDescription?.length ?? defaults?.description?.length ?? 0}
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="seoImage" className="block text-sm font-medium text-surface-700">
            Social image URL
          </label>
          <input
            id="seoImage"
            type="url"
            value={value.seoImage ?? ""}
            onChange={(e) => update("seoImage", e.target.value || null)}
            placeholder={defaults?.image ?? undefined}
            className="w-full rounded-lg border border-surface-300 bg-white px-4 py-2.5 text-sm text-surface-900 placeholder:text-surface-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <p className="text-xs text-surface-400">
            Used when sharing on social media.
          </p>
        </div>
      </div>

      <SeoPreview
        title={value.seoTitle ?? defaults?.title ?? "Untitled page"}
        description={value.seoDescription ?? defaults?.description ?? ""}
        image={value.seoImage ?? defaults?.image ?? null}
        siteName={siteName}
        noindex={noindex}
      />

      {warnings.length > 0 && (
        <div className="space-y-1.5 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <p className="text-xs font-semibold text-amber-800">Things to review</p>
          {warnings.map((warning, i) => (
            <p key={i} className="text-xs text-amber-700">
              {warning}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}