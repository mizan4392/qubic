/**
 * Health payload returned by `GET /<prefix>/v<version>/health`.
 *
 * Part of the public API contract — the frontends and any uptime monitor
 * consume it as-is.
 */
export interface HealthResponse {
  status: 'ok'
  uptime: number
  timestamp: string
}
