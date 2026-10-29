export interface SeoReviewInput {
  title: string
  description?: string | null
  body?: string | null
  seoTitle?: string | null
  seoDescription?: string | null
  seoImage?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  noindex?: boolean
  slug?: string
  duplicateTitle?: boolean
  travelGuidance?: boolean
}

export function seoWarnings(input: SeoReviewInput): string[] {
  const warnings: string[] = []
  const title = input.seoTitle || input.title
  const description = input.seoDescription || input.description || ""
  if (!input.seoTitle) warnings.push("SEO title is missing; the page title will be used.")
  if (!description.trim()) warnings.push("Meta description is missing.")
  if (title.length > 70) warnings.push("SEO title is longer than commonly displayed snippets.")
  if (description && (description.length < 70 || description.length > 180)) {
    warnings.push("Meta description may be shorter or longer than a typical snippet.")
  }
  if (!input.seoImage) warnings.push("Social image is missing.")
  if (input.imageUrl && !input.imageAlt) warnings.push("Image alt text is missing.")
  if ((input.body || "").trim().length > 0 && (input.body || "").trim().length < 120) {
    warnings.push("Page content looks thin and may not answer a visitor’s question.")
  }
  if (input.duplicateTitle) warnings.push("Another record appears to use the same metadata title.")
  if (input.travelGuidance) warnings.push("Visa or travel guidance should be reviewed before publication.")
  if (input.noindex) warnings.push("Noindex is enabled, so this page asks search engines not to index it.")
  return warnings
}
