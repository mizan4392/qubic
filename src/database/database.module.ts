import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ConfigModule, ConfigService } from '@nestjs/config'

/**
 * Database connection module.
 *
 * Uses TypeORM with PostgreSQL. Schema synchronization is disabled in favor
 * of explicit migrations. Entities and migrations are auto-discovered.
 */
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...config.get('database'),
        autoLoadEntities: true,
      }),
    }),
  ],
})
export class DatabaseModule {}
