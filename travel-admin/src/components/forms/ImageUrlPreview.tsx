import { Image as LucideImage, AlertCircle } from "lucide-react"

interface ImageUrlPreviewProps {
  url: string | null
  label?: string
}

export function ImageUrlPreview({ url, label = "Image preview" }: ImageUrlPreviewProps) {
  if (!url) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-dashed border-surface-300 bg-surface-50 px-3 py-3 text-xs text-surface-400">
        <LucideImage className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
        <span>No image URL set</span>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-surface-400">
        {label}
      </span>
      <div className="overflow-hidden rounded-lg border border-surface-200 bg-white">
        <img
          src={url}
          alt="Preview"
          className="h-32 w-full object-cover"
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget
            img.style.display = "none"
            const fallback = img.parentElement?.querySelector("[data-fallback]")
            if (fallback) (fallback as HTMLElement).style.display = "flex"
          }}
        />
        <div data-fallback className="hidden h-32 items-center justify-center gap-2 text-xs text-amber-600">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          <span>Unable to load image</span>
        </div>
      </div>
    </div>
  )
}