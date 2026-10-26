import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { Strategy } from 'passport-local'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { AdminUser, AdminRole } from '../../entities/admin-user.entity'

/**
 * Local strategy for admin email/password authentication.
 * Verifies credentials and ensures admin is active.
 */
@Injectable()
export class AdminLocalStrategy extends PassportStrategy(Strategy, 'admin-local') {
  constructor(
    @InjectRepository(AdminUser)
    private readonly adminUserRepo: Repository<AdminUser>,
  ) {
    super({
      usernameField: 'email',
      passwordField: 'password',
      passReqToCallback: false,
    })
  }

  async validate(email: string, password: string): Promise<AdminUser> {
    const normalizedEmail = email.trim().toLowerCase()

    const admin = await this.adminUserRepo.findOne({
      where: { email: normalizedEmail },
    })

    if (!admin) {
      throw new UnauthorizedException('Invalid credentials')
    }

    if (!admin.isActive) {
      throw new UnauthorizedException('Account is inactive')
    }

    const isPasswordValid = await bcrypt.compare(password, admin.passwordHash)

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials')
    }

    return admin
  }
}