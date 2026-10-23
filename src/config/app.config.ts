import { registerAs } from '@nestjs/config'

/**
 * Validated application configuration.
 *
 * Values are read once at boot and fail fast when a required variable is
 * missing, so a misconfigured deployment never starts in a broken state.
 */
export const appConfig = registerAs('app', () => {
  const port = Number.parseInt(process.env.PORT ?? '4000', 10)
  const nodeEnv = process.env.NODE_ENV ?? 'development'
  const apiVersion = Number.parseInt(process.env.API_VERSION ?? '1', 10)

  const corsOrigins = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  if (corsOrigins.length === 0) {
    throw new Error(
      'Missing required environment variable: CORS_ORIGINS. ' +
        'Set it to a comma-separated allowlist of the website and admin origins, ' +
        'e.g. "https://travel.example.com,https://admin.travel.example.com".',
    )
  }

  if (corsOrigins.includes('*')) {
    throw new Error('CORS_ORIGINS must not contain "*". List the allowed origins explicitly.')
  }

  return {
    nodeEnv,
    port,
    isProduction: nodeEnv === 'production',
    apiPrefix: process.env.API_PREFIX ?? 'api',
    apiVersion,
    corsOrigins,
  }
})

/**
 * Validates required environment variables at startup.
 * Throws if any required variable is missing.
 */
export function validateEnv(): void {
  const required = [
    'CORS_ORIGINS',
    'DB_HOST',
    'DB_PORT',
    'DB_USERNAME',
    'DB_PASSWORD',
    'DB_NAME',
  ]

  const missing = required.filter((key) => !process.env[key])

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}. ` +
        'Please check your .env file.',
    )
  }
}

/**
 * Authentication configuration.
 */
export const authConfig = registerAs('auth', () => {
  const jwtSecret = process.env.AUTH_JWT_SECRET
  const jwtExpiresIn = process.env.AUTH_JWT_EXPIRES_IN ?? '1h'
  const cookieName = process.env.AUTH_COOKIE_NAME ?? 'admin_session'
  const cookieDomain = process.env.AUTH_COOKIE_DOMAIN
  const adminOrigin = process.env.ADMIN_ORIGIN

  if (!jwtSecret) {
    throw new Error('Missing required environment variable: AUTH_JWT_SECRET')
  }

  if (jwtSecret.length < 32) {
    throw new Error('AUTH_JWT_SECRET must be at least 32 characters long')
  }

  return {
    jwtSecret,
    jwtExpiresIn,
    cookieName,
    cookieDomain,
    adminOrigin,
  }
})
