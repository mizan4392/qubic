jest.mock('@nestjs/jwt', () => ({ JwtService: class JwtService {} }))
jest.mock('@nestjs/config', () => ({ ConfigService: class ConfigService {} }))
jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}))
jest.mock('bcrypt', () => ({ compare: jest.fn(async () => true) }))

import * as bcrypt from 'bcrypt'
import { UnauthorizedException } from '@nestjs/common'
import { AuthService } from './auth.service'
import { AdminRole, AdminUser } from '../entities/admin-user.entity'

describe('AuthService', () => {
  const comparePassword = jest.mocked(bcrypt.compare)

  const createAdmin = (overrides: Partial<AdminUser> = {}) =>
    ({
      id: 'admin-id',
      email: 'admin@example.com',
      name: 'Admin',
      role: AdminRole.ADMIN,
      isActive: true,
      passwordHash: '$2b$12$hash',
      lastLoginAt: null,
      ...overrides,
    }) as AdminUser

  const createService = (admin: AdminUser | null) => {
    const queryBuilder = {
      addSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue(admin),
    }
    const repository = {
      createQueryBuilder: jest.fn().mockReturnValue(queryBuilder),
      save: jest.fn().mockImplementation(async (value) => value),
    }
    const service = new AuthService(
      {} as never,
      {} as never,
      repository as never,
    )
    return { service, repository, queryBuilder }
  }

  afterEach(() => {
    comparePassword.mockClear()
  })

  it('selects the hidden password hash before comparing login credentials', async () => {
    const admin = createAdmin()
    const { service, repository, queryBuilder } = createService(admin)
    await expect(
      service.validateAdmin(' ADMIN@example.com ', 'correct-password'),
    ).resolves.toBe(admin)

    expect(repository.createQueryBuilder).toHaveBeenCalledWith('admin')
    expect(queryBuilder.addSelect).toHaveBeenCalledWith('admin.passwordHash')
    expect(queryBuilder.where).toHaveBeenCalledWith('admin.email = :email', {
      email: 'admin@example.com',
    })
    expect(comparePassword).toHaveBeenCalledWith('correct-password', admin.passwordHash)
  })

  it('rejects accounts without a hash instead of passing undefined to bcrypt', async () => {
    const { service } = createService(createAdmin({ passwordHash: '' }))

    await expect(
      service.validateAdmin('admin@example.com', 'correct-password'),
    ).rejects.toBeInstanceOf(UnauthorizedException)
    expect(comparePassword).not.toHaveBeenCalled()
  })
})
