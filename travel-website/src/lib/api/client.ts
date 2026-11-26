const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
const API_INTERNAL_BASE_URL = process.env.API_INTERNAL_BASE_URL
const REVALIDATE = Number(process.env.NEXT_REVALIDATE_SECONDS || '60')

if (!API_BASE_URL) {
  throw new Error('NEXT_PUBLIC_API_BASE_URL must be configured')
}

const API_ORIGIN = new URL(API_BASE_URL).origin

export const API_CONFIG = {
  baseUrl: API_BASE_URL,
  revalidate: REVALIDATE,
} as const

export function apiAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null
  try {
    const url = new URL(path, API_ORIGIN)
    // Only allow http/https and same-origin URLs
    if (!['http:', 'https:'].includes(url.protocol)) return null
    if (url.origin !== API_ORIGIN) return null
    return url.toString()
  } catch {
    return null
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const REQUEST_TIMEOUT_MS = 10000

async function fetchApi<T>(
  endpoint: string,
  options?: { revalidate?: number; tags?: string[] },
): Promise<T> {
  const baseUrl =
    typeof window === 'undefined'
      ? API_INTERNAL_BASE_URL || API_CONFIG.baseUrl
      : API_CONFIG.baseUrl
  const url = `${baseUrl}${endpoint}`
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    const res = await fetch(url, {
      signal: controller.signal,
      next: {
        revalidate: options?.revalidate ?? API_CONFIG.revalidate,
        tags: options?.tags,
      },
    })
    clearTimeout(timeoutId)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      throw new ApiError(data?.message || `API error: ${res.status}`, res.status, data)
    }

    return res.json() as Promise<T>
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw new ApiError(error instanceof Error ? error.message : 'Network error', 0)
  }
}

export async function apiGet<T>(
  endpoint: string,
  options?: { revalidate?: number; tags?: string[] },
): Promise<T> {
  return fetchApi<T>(endpoint, options)
}

export async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
  const url = `${API_CONFIG.baseUrl}${endpoint}`
  const csrfToken = typeof document !== 'undefined' ? document.cookie.match('(?:^|; )x-csrf-token=([^;]*)')?.[1] : undefined
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new ApiError(data?.message || `API error: ${res.status}`, res.status, data)
  }

  return res.json() as Promise<T>
}
