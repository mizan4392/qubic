import { Command, Console } from 'nestjs-console'
import { SeedService } from './seed.service'

/**
 * CLI command for database seeding.
 * Usage: pnpm seed:run (or npx nestjs-command seed:run)
 */
@Console({
  command: 'seed',
  description: 'Database seeding commands',
})
export class SeedCommand {
  constructor(private readonly seedService: SeedService) {}

  @Command({
    command: 'run',
    description: 'Run database seed (idempotent - safe to rerun)',
  })
  async run(): Promise<void> {
    await this.seedService.run()
  }

  @Command({
    command: 'run:force',
    description: 'Force run seed even if env vars suggest production with defaults',
  })
  async forceRun(): Promise<void> {
    if (process.env.NODE_ENV === 'production') {
      console.warn('WARNING: Running seed in production environment!')
      console.warn('This will update the admin user password and other data.')
      console.warn('Set SEED_ADMIN_PASSWORD to a secure value before running.')
      throw new Error('Production seed requires secure SEED_ADMIN_PASSWORD')
    }

    await this.seedService.run()
  }
}
