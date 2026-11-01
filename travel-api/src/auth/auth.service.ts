import { Injectable, Logger, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { AdminUser, AdminRole } from '../entities/admin-user.entity'

export interface TokenPair {
  accessToken: string
  expiresIn: number
}

export interface JwtPayload {
  sub: string
  email: string
  role: AdminRole
}

/**
 * Authentication service for admin users.
 * Handles login, token generation, validation, and logout.
 */
@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name)

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(AdminUser)
    private readonly adminUserRepo: Repository<AdminUser>,
  ) {}

  /**
   * Validate admin credentials and return admin if valid.
   * Checks email, password hash, and active status.
   */
  async validateAdmin(email: string, password: string): Promise<AdminUser> {
    const normalizedEmail = email.trim().toLowerCase()

    const admin = await this.adminUserRepo
      .createQueryBuilder('admin')
      .addSelect('admin.passwordHash')
      .where('admin.email = :email', { email: normalizedEmail })
      .getOne()

    if (!admin) {
      this.logger.warn(`Login attempt for non-existent admin: ${normalizedEmail}`)
      throw new UnauthorizedException('Invalid credentials')
    }

    if (!admin.isActive) {
      this.logger.warn(`Login attempt for inactive admin: ${normalizedEmail}`)
      throw new UnauthorizedException('Account is inactive')
    }

    if (!admin.passwordHash) {
      this.logger.error(`Admin account has no password hash: ${normalizedEmail}`)
      throw new UnauthorizedException('Invalid credentials')
    }

    const isPasswordValid = await bcrypt.compare(password, admin.passwordHash)

    if (!isPasswordValid) {
      this.logger.warn(`Failed login attempt for admin: ${normalizedEmail}`)
      throw new UnauthorizedException('Invalid credentials')
    }

    // Update last login timestamp
    admin.lastLoginAt = new Date()
    await this.adminUserRepo.save(admin)

    this.logger.log(`Admin logged in: ${admin.email}`)
    return admin
  }

  /**
   * Generate JWT access token for admin.
   */
  generateToken(admin: AdminUser): TokenPair {
    const payload: JwtPayload = {
      sub: admin.id,
      email: admin.email,
      role: admin.role,
    }

    const expiresIn = this.configService.get<string>('auth.jwtExpiresIn') ?? '1h'
    const expiresInSeconds = this.parseExpiresIn(expiresIn)
    const accessToken = this.jwtService.sign(payload, { expiresIn: expiresInSeconds })

    return { accessToken, expiresIn: expiresInSeconds }
  }

  /**
   * Parse expiresIn string (e.g., '1h', '7d') to seconds.
   */
  private parseExpiresIn(expiresIn: string): number {
    const match = expiresIn.match(/^(\d+)([smhd])$/)
    if (!match || !match[1]) return 3600 // Default 1 hour

    const value = parseInt(match[1], 10)
    const unit = match[2]

    switch (unit) {
      case 's':
        return value
      case 'm':
        return value * 60
      case 'h':
        return value * 60 * 60
      case 'd':
        return value * 60 * 60 * 24
      default:
        return 3600
    }
  }

  /**
   * Verify JWT token and return payload.
   */
  async verifyToken(token: string): Promise<{ sub: string; email: string; role: string } | null> {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: string; email: string; role: string }>(token)
      return payload
    } catch {
      return null
    }
  }

  /**
   * Get admin by ID.
   */
  async getAdminById(id: string): Promise<AdminUser | null> {
    return this.adminUserRepo.findOne({ where: { id } })
  }
}