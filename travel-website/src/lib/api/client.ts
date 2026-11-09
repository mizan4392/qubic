const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1'
const REVALIDATE = Number(process.env.NEXT_REVALIDATE_SECONDS || '60')

export const API_CONFIG = {
  baseUrl: API_BASE_URL,
  revalidate: REVALIDATE,
} as const

export function apiAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null
  try {
    return new URL(path, new URL(API_CONFIG.baseUrl).origin).toString()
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

async function fetchApi<T>(
  endpoint: string,
  options?: { revalidate?: number; tags?: string[] },
): Promise<T> {
  const url = `${API_CONFIG.baseUrl}${endpoint}`
  try {
    const res = await fetch(url, {
      next: {
        revalidate: options?.revalidate ?? API_CONFIG.revalidate,
        tags: options?.tags,
      },
    })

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
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new ApiError(data?.message || `API error: ${res.status}`, res.status, data)
  }

  return res.json() as Promise<T>
}
