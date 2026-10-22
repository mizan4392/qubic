/**
 * Error payload returned by every failed request.
 *
 * The shape is part of the public API contract: both frontends rely on
 * `{ statusCode, message, path, timestamp }` being present.
 */
export interface ApiError {
  statusCode: number
  message: string
  error?: string
  path?: string
  timestamp: string
}
