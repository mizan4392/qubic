"use client"

import { useEffect, useState } from "react"
import { ImagePlus, Trash2, Upload } from "lucide-react"
import { ADMIN_API } from "@/lib/api/admin"
import { apiAssetUrl } from "@/lib/api/client"

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"]

interface DestinationImageFieldProps {
  imageUrl: string | null
  imageAlt: string
  onImageUrlChange: (value: string | null) => void
  onImageAltChange: (value: string) => void
  onUploadingChange: (value: boolean) => void
  onPendingUploadChange: (value: boolean) => void
}

export function DestinationImageField({
  imageUrl,
  imageAlt,
  onImageUrlChange,
  onImageAltChange,
  onUploadingChange,
  onPendingUploadChange,
}: DestinationImageFieldProps) {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const [localPreview, setLocalPreview] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setLocalPreview(null)
      return
    }

    const objectUrl = URL.createObjectURL(file)
    setLocalPreview(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const imagePreview = localPreview || apiAssetUrl(imageUrl)

  function selectFile(selected: File | undefined) {
    setError("")
    if (!selected) {
      setFile(null)
      onPendingUploadChange(false)
      return
    }

    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setFile(null)
      onPendingUploadChange(false)
      setError("Choose a JPEG, PNG, or WebP image.")
      return
    }
    if (selected.size > MAX_FILE_SIZE) {
      setFile(null)
      onPendingUploadChange(false)
      setError("Choose an image that is 5 MB or smaller.")
      return
    }

    setFile(selected)
    onPendingUploadChange(true)
  }

  async function uploadImage() {
    if (!file) return

    setUploading(true)
    onUploadingChange(true)
    setError("")
    try {
      const result = await ADMIN_API.uploadDestinationImage(file)
      onImageUrlChange(result.imageUrl)
      setFile(null)
      onPendingUploadChange(false)
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Image upload failed. Try again.",
      )
    } finally {
      setUploading(false)
      onUploadingChange(false)
    }
  }

  function removeImage() {
    onImageUrlChange(null)
    onImageAltChange("")
    setFile(null)
    onPendingUploadChange(false)
    setError("")
  }

  return (
    <section aria-labelledby="destination-image-heading" className="space-y-3">
      <div>
        <h2
          id="destination-image-heading"
          className="text-sm font-semibold text-surface-900"
        >
          Destination image
        </h2>
        <p className="mt-1 text-sm leading-5 text-surface-600">
          Upload a JPEG, PNG, or WebP image up to 5 MB. It will appear on the
          public destination cards. After upload, save the destination to store its URL.
        </p>
      </div>

      <div className="grid gap-4 rounded-xl border border-surface-200 bg-surface-50 p-4 md:grid-cols-[minmax(0,1.1fr)_minmax(14rem,0.9fr)] md:items-center">
        <div className="flex min-h-40 flex-col justify-center">
          <label
            htmlFor="destination-image-file"
            className="inline-flex min-h-11 w-fit cursor-pointer items-center justify-center gap-2 rounded-xl border border-surface-300 bg-white px-4 text-sm font-semibold text-surface-800 transition hover:bg-surface-100 focus-within:ring-2 focus-within:ring-brand-500"
          >
            <ImagePlus size={17} aria-hidden="true" />
            Choose image
          </label>
          <input
            id="destination-image-file"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              selectFile(event.currentTarget.files?.[0])
              event.currentTarget.value = ""
            }}
            aria-describedby="destination-image-help destination-image-error"
          />
          <p id="destination-image-help" className="mt-2 text-xs text-surface-500">
            {file
              ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} MB`
              : "No file selected"}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {file && (
              <button
                type="button"
                onClick={uploadImage}
                disabled={uploading}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-brand-600 px-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Upload size={15} aria-hidden="true" />
                {uploading ? "Uploading…" : "Upload image"}
              </button>
            )}
            {(imageUrl || file) && (
              <button
                type="button"
                onClick={removeImage}
                disabled={uploading}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-surface-300 bg-white px-3.5 text-sm font-medium text-surface-700 transition hover:bg-surface-100 disabled:opacity-60"
              >
                <Trash2 size={15} aria-hidden="true" />
                Remove image
              </button>
            )}
          </div>
        </div>

        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-surface-200 bg-white">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt={imageAlt || "Destination image preview"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 text-center text-sm text-surface-500">
              <ImagePlus size={22} aria-hidden="true" />
              <span>Image preview will appear here</span>
            </div>
          )}
        </div>
      </div>

      {imageUrl && (
        <div className="space-y-1.5">
          <label
            htmlFor="destination-image-alt"
            className="block text-sm font-medium text-surface-700"
          >
            Image description (alt text)
          </label>
          <input
            id="destination-image-alt"
            type="text"
            maxLength={200}
            required
            value={imageAlt}
            onChange={(event) => onImageAltChange(event.target.value)}
            placeholder="Describe what the image shows"
            className="min-h-11 w-full rounded-xl border border-surface-300 bg-white px-3.5 text-sm text-surface-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
          <p className="text-xs text-surface-500">
            This description is read by assistive technology and shown if the
            image cannot load.
          </p>
        </div>
      )}

      <p
        id="destination-image-error"
        role={error ? "alert" : undefined}
        aria-live="polite"
        className={error ? "text-sm text-red-700" : "sr-only"}
      >
        {error}
      </p>
      <p className="text-xs leading-5 text-surface-500">
        Uploads are stored on this API server&apos;s local disk for development.
        They are not shared across deployed server instances.
      </p>
    </section>
  )
}