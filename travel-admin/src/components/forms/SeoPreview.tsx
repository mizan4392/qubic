import { EyeOff, Globe } from "lucide-react"

interface SeoPreviewProps {
  title: string
  description: string
  image: string | null
  siteName?: string
  noindex?: boolean
}

export function SeoPreview({ title, description, image, siteName, noindex }: SeoPreviewProps) {
  const displayTitle = title || "Page title"
  const displayDescription = description || "Page description will appear here."
  const hostname = (siteName || "yourwebsite.com").toLowerCase().replace(/\s+/g, "")

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-surface-400">
          Search result preview
        </span>
        {noindex && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-surface-600">
            <EyeOff className="h-3 w-3" />
            Noindex
          </span>
        )}
      </div>
      <div className="overflow-hidden rounded-xl border border-surface-200 bg-white">
        <div className="flex items-center gap-2 border-b border-surface-200 bg-surface-50 px-4 py-2 text-xs text-surface-500">
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="truncate">{hostname}</span>
          <span aria-hidden="true">/</span>
          <span className="truncate text-surface-400">page</span>
        </div>
        <div className="p-4">
          <div className="flex gap-3">
            {image && (
              <img
                src={image}
                alt=""
                className="h-16 w-24 flex-shrink-0 rounded-md border border-surface-200 object-cover"
                loading="lazy"
              />
            )}
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-brand-700">
                {displayTitle}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-surface-600">
                {displayDescription}
              </p>
              <p className="mt-1 text-xs text-surface-400">{hostname}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}