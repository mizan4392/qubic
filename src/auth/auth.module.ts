import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { AdminLocalStrategy } from './strategy/admin-local.strategy'
import { AdminJwtStrategy } from './strategy/admin-jwt.strategy'
import { JwtAuthGuard } from './guard/jwt-auth.guard'
import { RolesGuard } from './guard/roles.guard'
import { AdminUser } from '../entities/admin-user.entity'

/**
 * Authentication module for admin users.
 * Provides login, logout, JWT token management, and role-based access control.
 */
@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'admin-jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('auth.jwtSecret')!,
        signOptions: {
          expiresIn: config.get<string>('auth.jwtExpiresIn', '1h') as any,
        },
      }),
    }),
    TypeOrmModule.forFeature([AdminUser]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    AdminLocalStrategy,
    AdminJwtStrategy,
    JwtAuthGuard,
    RolesGuard,
  ],
  exports: [AuthService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}