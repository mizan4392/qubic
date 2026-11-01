import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ConsoleModule } from 'nestjs-console'
import { appConfig, authConfig } from './config/app.config'
import databaseConfig from './config/database.config'
import { DatabaseModule } from './database/database.module'
import { HealthModule } from './health/health.module'
import { SeedModule } from './database/seeds/seed.module'
import { PublicModule } from './public/public.module'
import { AuthModule } from './auth/auth.module'
import { AdminModule } from './admin/admin.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ['.env.local', '.env'],
      load: [appConfig, authConfig, databaseConfig],
    }),
    ConsoleModule,
    DatabaseModule,
    HealthModule,
    SeedModule,
    PublicModule,
    AuthModule,
    AdminModule,
  ],
})
export class AppModule {}
