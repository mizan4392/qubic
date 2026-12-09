const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL must be configured");
}
const API_ORIGIN = new URL(API_BASE_URL).origin;

export function apiAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  try {
    return new URL(path, API_ORIGIN).toString();
  } catch {
    return null;
  }
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(endpoint: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(init?.headers);
  if (
    init?.body &&
    !(typeof FormData !== "undefined" && init.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(url, {
    ...init,
    headers,
    credentials: "include",
  });

  if (!res.ok) {
    let data: unknown = null;
    try {
      data = await res.json();
    } catch {
      // Some API errors do not include a JSON response body.
    }

    const body = data as { message?: string | string[] } | null;
    const message = Array.isArray(body?.message)
      ? body.message.join(", ")
      : body?.message || `API error: ${res.status}`;
    throw new ApiError(message, res.status, data);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

function withQuery(endpoint: string, query?: object): string {
  if (!query) return endpoint;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const serialized = params.toString();
  return serialized ? `${endpoint}?${serialized}` : endpoint;
}

export const api = {
  get: <T>(endpoint: string, query?: object, init?: RequestInit) =>
    request<T>(withQuery(endpoint, query), init),
  post: <T>(endpoint: string, body?: unknown, init?: RequestInit) =>
    request<T>(endpoint, {
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body),
      ...init,
    }),
  upload: <T>(endpoint: string, body: FormData) =>
    request<T>(endpoint, { method: "POST", body }),
  patch: <T>(endpoint: string, body?: unknown, init?: RequestInit) =>
    request<T>(endpoint, {
      method: "PATCH",
      body: body === undefined ? undefined : JSON.stringify(body),
      ...init,
    }),
  delete: <T>(endpoint: string, init?: RequestInit) =>
    request<T>(endpoint, { method: "DELETE", ...init }),
};

export const REVALIDATE = 60;
export { API_BASE_URL };
