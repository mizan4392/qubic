import { registerAs } from '@nestjs/config'
import type { LogLevel } from 'typeorm'

/**
 * Database configuration.
 *
 * `synchronize` is intentionally disabled — schema changes go through
 * reviewed migrations only, never implicit DDL at boot.
 */
export default registerAs('database', () => {
  const isTest = process.env.NODE_ENV === 'test'
  const logging: LogLevel[] =
    process.env.NODE_ENV === 'development'
      ? ['error', 'warn', 'query']
      : ['error']

  return {
    type: 'postgres' as const,
    host: process.env.DB_HOST ?? 'localhost',
    port: Number.parseInt(process.env.DB_PORT ?? '5432', 10),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
    database: process.env.DB_NAME ?? (isTest ? 'travel_api_test' : 'travel_api'),
    entities: [__dirname + '/../entities/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
    synchronize: isTest, // Only enable sync in test environment
    logging,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  }
})