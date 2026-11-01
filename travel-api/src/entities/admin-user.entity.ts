import { Column, Entity, Index } from 'typeorm'
import { BaseEntity } from './base.entity'

export enum AdminRole {
  ADMIN = 'admin',
  EDITOR = 'editor',
}

/**
 * Admin users who can access the admin panel.
 * Roles: admin (full access) or editor (content only).
 */
@Entity('admin_users')
@Index(['email'], { unique: true })
export class AdminUser extends BaseEntity {
  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string

  @Column({ type: 'varchar', length: 255, select: false, name: 'password_hash' })
  passwordHash!: string

  @Column({ type: 'varchar', length: 100, nullable: true })
  name!: string | null

  @Column({
    type: 'enum',
    enum: AdminRole,
    default: AdminRole.EDITOR,
  })
  role!: AdminRole

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive!: boolean

  @Column({ type: 'timestamptz', nullable: true, name: 'last_login_at' })
  lastLoginAt!: Date | null
}